import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, FileDown, Tag } from 'lucide-react';
import DropZone from '../../components/ui/DropZone';
import {
  LABEL_PRESETS,
  buildLabelsPdfBytes,
  drawLabelsOnCanvas,
  parseCsvText,
} from '../../utils/csvLabels';

const SAMPLE_ROWS = [
  ['Alex Morgan', '420 Market St, San Francisco, CA', '+1 415-555-0142'],
  ['Priya Patel', '18 MG Road, Bengaluru 560001', '+91 98250-12345'],
  ['Daniel Kim', '88 King St W, Toronto, ON', '+1 416-555-0198'],
  ['Meera Shah', 'C.G. Road, Navrangpura, Ahmedabad', '+91 98765-43210'],
  ['Sofia Rossi', 'Via Roma 12, Milano, Italy', '+39 02-555-0177'],
  ['Lucas Meyer', 'Friedrichstr 44, Berlin, Germany', '+49 30-555-0181'],
];

const CsvToLabels = () => {
  const canvasRef = useRef(null);
  const [sourceTab, setSourceTab] = useState('csv');
  const [rows, setRows] = useState(SAMPLE_ROWS);
  const [manualText, setManualText] = useState(SAMPLE_ROWS.map((r) => r.join(', ')).join('\n'));
  const [skipHeader, setSkipHeader] = useState(false);
  const [fileName, setFileName] = useState('Sample Data');
  const [pageIndex, setPageIndex] = useState(0);
  const [balooLoaded, setBalooLoaded] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [isExporting, setIsExporting] = useState(false);

  const [options, setOptions] = useState({
    preset: 'a4-3x8',
    columns: 3,
    rows: 8,
    topMargin: 100,
    bottomMargin: 100,
    columnGap: 20,
    fontSize: 64,
    lineHeight: 82,
    fontFamily: 'Inter, sans-serif',
    textColor: '#111827',
    showBorders: true,
  });

  useEffect(() => {
    const raw = import.meta.env.BASE_URL || '/';
    const base = raw.endsWith('/') ? raw : `${raw}/`;
    if (typeof FontFace === 'undefined') return;
    const font = new FontFace('baloo', `url(${base}fonts/BalooBhai2-Bold.ttf)`, {
      style: 'normal',
      weight: '700',
    });
    font
      .load()
      .then((loaded) => {
        document.fonts.add(loaded);
        setBalooLoaded(true);
      })
      .catch(() => setBalooLoaded(false));
  }, []);

  const perPage = Math.max(1, options.columns) * Math.max(1, options.rows);
  const totalPages = Math.max(1, Math.ceil(rows.length / perPage));
  const safePage = Math.min(pageIndex, totalPages - 1);

  const effectiveFontFamily = useMemo(() => {
    if (options.fontFamily === 'baloo' && !balooLoaded) return 'sans-serif';
    return options.fontFamily;
  }, [options.fontFamily, balooLoaded]);

  useEffect(() => {
    if (canvasRef.current) {
      drawLabelsOnCanvas(
        canvasRef.current,
        rows,
        { ...options, fontFamily: effectiveFontFamily },
        safePage,
      );
    }
  }, [rows, options, effectiveFontFamily, safePage]);

  const handlePresetChange = (preset) => {
    if (preset === 'custom') {
      setOptions((prev) => ({ ...prev, preset: 'custom' }));
      return;
    }
    const cfg = LABEL_PRESETS[preset];
    setOptions((prev) => ({
      ...prev,
      preset,
      columns: cfg.columns,
      rows: cfg.rows,
      fontSize: cfg.fontSize,
      lineHeight: cfg.lineHeight,
    }));
    setPageIndex(0);
  };

  const handleFileSelect = async (selectedFile) => {
    const file = Array.isArray(selectedFile) ? selectedFile[0] : selectedFile;
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = parseCsvText(text, skipHeader);
      setRows(parsed);
      setManualText(parsed.map((r) => r.join(', ')).join('\n'));
      setFileName(file.name);
      setPageIndex(0);
      setStatusMessage({
        type: 'success',
        text: `Loaded ${parsed.length} labels across ${Math.max(1, Math.ceil(parsed.length / perPage))} A4 sheet(s).`,
      });
    } catch {
      setStatusMessage({ type: 'error', text: 'Failed to read CSV file.' });
    }
  };

  const handleManualApply = (text) => {
    setManualText(text);
    const parsed = parseCsvText(text, false);
    setRows(parsed);
    setFileName('Manual Input');
    setPageIndex(0);
  };

  const handleDownloadSample = () => {
    const csv = SAMPLE_ROWS.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sample-labels.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `labels-page-${safePage + 1}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleDownloadPdf = async () => {
    const canvas = canvasRef.current;
    if (!canvas || rows.length === 0) return;

    setIsExporting(true);
    try {
      const offscreen = document.createElement('canvas');
      offscreen.width = canvas.width;
      offscreen.height = canvas.height;
      const pagePngs = [];

      for (let p = 0; p < totalPages; p++) {
        drawLabelsOnCanvas(
          offscreen,
          rows,
          { ...options, fontFamily: effectiveFontFamily },
          p,
        );
        const blob = await new Promise((resolve) => offscreen.toBlob(resolve, 'image/png'));
        pagePngs.push(new Uint8Array(await blob.arrayBuffer()));
      }

      const pdfBytes = await buildLabelsPdfBytes(pagePngs);
      const pdfBlob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'labels.pdf';
      link.click();
      URL.revokeObjectURL(url);
      setStatusMessage({ type: 'success', text: `Exported ${totalPages}-page A4 PDF.` });
    } catch {
      setStatusMessage({ type: 'error', text: 'Failed to export PDF.' });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
            <Tag className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">
              {fileName} &bull; {rows.length} labels ({totalPages} A4 sheet{totalPages > 1 ? 's' : ''})
            </div>
            <div className="text-xs text-gray-500">
              Grid: {options.columns} columns × {options.rows} rows ({perPage}/page)
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleDownloadSample}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <FileDown className="w-4 h-4" />
            Sample CSV
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={rows.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 disabled:opacity-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download PNG
          </button>
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={rows.length === 0 || isExporting}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            {isExporting ? 'Generating PDF...' : `Download PDF (${totalPages}p)`}
          </button>
        </div>
      </div>

      {statusMessage ? (
        <div
          className={`rounded-xl px-4 py-3 text-sm border ${
            statusMessage.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-700'
              : 'bg-green-50 border-green-200 text-green-700'
          }`}
        >
          {statusMessage.text}
        </div>
      ) : null}

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="flex border-b border-gray-200 bg-gray-50">
              <button
                type="button"
                onClick={() => setSourceTab('csv')}
                className={`flex-1 py-3 px-4 text-sm font-semibold transition-colors ${
                  sourceTab === 'csv'
                    ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Upload CSV
              </button>
              <button
                type="button"
                onClick={() => setSourceTab('manual')}
                className={`flex-1 py-3 px-4 text-sm font-semibold transition-colors ${
                  sourceTab === 'manual'
                    ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Edit / Paste Text
              </button>
            </div>

            <div className="p-5 space-y-4">
              {sourceTab === 'csv' ? (
                <>
                  <DropZone onFileSelect={handleFileSelect} accept=".csv,text/csv" />
                  <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={skipHeader}
                      onChange={(e) => setSkipHeader(e.target.checked)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    Skip first row (CSV header)
                  </label>
                </>
              ) : (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                    Label Lines (one sticker per line)
                  </label>
                  <textarea
                    rows={7}
                    value={manualText}
                    onChange={(e) => handleManualApply(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 p-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none"
                    placeholder="Name, Address, Phone"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-4">
            <h2 className="text-base font-bold text-gray-900">Layout &amp; Typography Options</h2>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                Sheet Grid Plan
              </label>
              <select
                value={options.preset}
                onChange={(e) => handlePresetChange(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 outline-none"
              >
                <option value="a4-3x8">{LABEL_PRESETS['a4-3x8'].label}</option>
                <option value="a4-2x5">{LABEL_PRESETS['a4-2x5'].label}</option>
                <option value="a4-4x10">{LABEL_PRESETS['a4-4x10'].label}</option>
                <option value="custom">Custom Grid...</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                  Columns
                </label>
                <input
                  type="number"
                  min={1}
                  max={6}
                  value={options.columns}
                  onChange={(e) =>
                    setOptions((prev) => ({
                      ...prev,
                      preset: 'custom',
                      columns: Math.max(1, Math.min(6, Number(e.target.value) || 1)),
                    }))
                  }
                  className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                  Rows per Page
                </label>
                <input
                  type="number"
                  min={1}
                  max={15}
                  value={options.rows}
                  onChange={(e) =>
                    setOptions((prev) => ({
                      ...prev,
                      preset: 'custom',
                      rows: Math.max(1, Math.min(15, Number(e.target.value) || 1)),
                    }))
                  }
                  className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                Font Style
              </label>
              <select
                value={options.fontFamily}
                onChange={(e) => setOptions((prev) => ({ ...prev, fontFamily: e.target.value }))}
                className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 outline-none"
              >
                <option value="Inter, sans-serif">Inter / Sans-Serif</option>
                <option value="baloo">Baloo Bhai 2 (Multilingual)</option>
                <option value="Georgia, serif">Georgia / Serif</option>
                <option value="ui-monospace, monospace">Monospace</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                <span>Font Size (px on A4 300 DPI)</span>
                <span className="text-blue-600">{options.fontSize}px</span>
              </div>
              <input
                type="range"
                min={28}
                max={110}
                step={2}
                value={options.fontSize}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setOptions((prev) => ({
                    ...prev,
                    fontSize: val,
                    lineHeight: Math.round(val * 1.28),
                  }));
                }}
                className="w-full accent-blue-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                  Text Color
                </label>
                <select
                  value={options.textColor}
                  onChange={(e) => setOptions((prev) => ({ ...prev, textColor: e.target.value }))}
                  className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 outline-none"
                >
                  <option value="#111827">Charcoal (#111827)</option>
                  <option value="#2563eb">Brand Blue (#2563eb)</option>
                  <option value="#782718">Maroon (#782718)</option>
                  <option value="#047857">Emerald (#047857)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                  Column Gap (px)
                </label>
                <input
                  type="number"
                  min={0}
                  value={options.columnGap}
                  onChange={(e) =>
                    setOptions((prev) => ({
                      ...prev,
                      columnGap: Math.max(0, Number(e.target.value) || 0),
                    }))
                  }
                  className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={options.showBorders}
                onChange={(e) => setOptions((prev) => ({ ...prev, showBorders: e.target.checked }))}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              Show cut-guide label borders
            </label>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-gray-900">A4 Sheet Preview</h2>
              <p className="text-xs text-gray-500">
                Page {safePage + 1} of {totalPages} &bull; 2480 × 3508 px
              </p>
            </div>
            {totalPages > 1 ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage === 0}
                  onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
                  className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages - 1}
                  onClick={() => setPageIndex((p) => Math.min(totalPages - 1, p + 1))}
                  className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ) : null}
          </div>

          <div className="flex justify-center bg-gray-50 rounded-xl p-4 border border-gray-100">
            <canvas
              ref={canvasRef}
              width={2480}
              height={3508}
              className="w-full max-w-[560px] h-auto border border-gray-200 rounded-lg bg-white shadow-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CsvToLabels;
