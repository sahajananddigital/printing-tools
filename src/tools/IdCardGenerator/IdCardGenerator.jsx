import React, { useCallback, useEffect, useRef, useState } from 'react';
import Cropper from 'react-easy-crop';
import { Download, IdCard, RotateCcw, RotateCw, Trash2, Upload, X } from 'lucide-react';
import {
  ID_CARD_TEMPLATES,
  createCroppedDataUrl,
  renderIdCardCanvas,
} from '../../utils/idCardRenderer';

const IdCardGenerator = () => {
  const previewCanvasRef = useRef(null);
  const [croppedPhoto, setCroppedPhoto] = useState(null);
  const [rawImageSrc, setRawImageSrc] = useState(null);
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [statusMessage, setStatusMessage] = useState(null);

  const [config, setConfig] = useState({
    template: 'event-badge',
    accentColor: '#2563eb',
    organization: 'Annual Tech Summit 2026',
    roleTag: 'Delegate',
    fullName: 'Alex Morgan',
    subtitle: '+1 415-555-0142 • ID #1042',
    photoShape: 'rounded',
    photoSize: 340,
    fontSize: 48,
    customBgUrl: null,
  });

  useEffect(() => {
    if (!previewCanvasRef.current) return;
    renderIdCardCanvas(previewCanvasRef.current, config, croppedPhoto).catch(() => {
      setStatusMessage({ type: 'error', text: 'Failed to render card preview.' });
    });
  }, [config, croppedPhoto]);

  const handleTemplateChange = (template) => {
    setConfig((prev) => ({
      ...prev,
      template,
      photoSize: ID_CARD_TEMPLATES[template].defaultPhotoSize,
    }));
  };

  const handlePhotoSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setRawImageSrc(String(reader.result));
      setCrop({ x: 0, y: 0 });
      setZoom(1);
      setRotation(0);
      setCropModalOpen(true);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleCustomBgSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setConfig((prev) => ({ ...prev, customBgUrl: String(reader.result) }));
      setStatusMessage({ type: 'success', text: `Applied custom background: ${file.name}` });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const onCropComplete = useCallback((_, areaPixels) => {
    setCroppedAreaPixels(areaPixels);
  }, []);

  const handleApplyCrop = async () => {
    if (!rawImageSrc) return;
    const dataUrl = await createCroppedDataUrl(rawImageSrc, croppedAreaPixels, rotation);
    setCroppedPhoto(dataUrl);
    setCropModalOpen(false);
    setStatusMessage({ type: 'success', text: 'Portrait cropped and updated.' });
  };

  const handleDownload = (format) => {
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    const ext = format === 'image/png' ? 'png' : 'jpg';
    const slug = (config.fullName || 'id-card').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const link = document.createElement('a');
    link.download = `${slug}-${config.template}.${ext}`;
    link.href = canvas.toDataURL(format, 0.94);
    link.click();
    setStatusMessage({ type: 'success', text: `Downloaded ${link.download}.` });
  };

  const activePreset = ID_CARD_TEMPLATES[config.template];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
            <IdCard className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-semibold text-gray-900">{activePreset.label}</div>
            <div className="text-xs text-gray-500">
              Shape: {config.photoShape} &bull; 100% browser-rendered canvas
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleDownload('image/jpeg')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download JPG
          </button>
          <button
            type="button"
            onClick={() => handleDownload('image/png')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download PNG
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
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-4">
            <h2 className="text-base font-bold text-gray-900">1. Template &amp; Background Plan</h2>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                Card / Poster Plan
              </label>
              <select
                value={config.template}
                onChange={(e) => handleTemplateChange(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 outline-none"
              >
                {Object.entries(ID_CARD_TEMPLATES).map(([id, item]) => (
                  <option key={id} value={id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                  Accent Theme
                </label>
                <select
                  value={config.accentColor}
                  onChange={(e) => setConfig((prev) => ({ ...prev, accentColor: e.target.value }))}
                  className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 outline-none"
                >
                  <option value="#2563eb">Brand Blue (#2563eb)</option>
                  <option value="#4f46e5">Indigo (#4f46e5)</option>
                  <option value="#059669">Emerald (#059669)</option>
                  <option value="#dc2626">Crimson (#dc2626)</option>
                  <option value="#1e293b">Charcoal (#1e293b)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                  Photo Shape
                </label>
                <select
                  value={config.photoShape}
                  onChange={(e) => setConfig((prev) => ({ ...prev, photoShape: e.target.value }))}
                  className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 outline-none"
                >
                  <option value="rounded">Rounded Square</option>
                  <option value="circle">Circle</option>
                  <option value="square">Sharp Square</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-400 hover:bg-blue-50/40 transition-colors text-sm font-medium text-gray-700">
                <Upload className="w-4 h-4 text-blue-600" />
                <span>
                  {config.customBgUrl
                    ? 'Replace Custom Background'
                    : 'Optional: Upload Custom Background'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCustomBgSelect}
                  className="hidden"
                />
              </label>
              {config.customBgUrl ? (
                <button
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, customBgUrl: null }))}
                  className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Reset
                </button>
              ) : null}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-4">
            <h2 className="text-base font-bold text-gray-900">2. Portrait &amp; Card Details</h2>

            <div className="flex flex-wrap items-center gap-3">
              <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-400 hover:bg-blue-50/40 transition-colors text-sm font-semibold text-gray-700">
                <Upload className="w-4 h-4 text-blue-600" />
                <span>{croppedPhoto ? 'Upload New Photo' : 'Upload & Crop Portrait'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoSelect}
                  className="hidden"
                />
              </label>
              {croppedPhoto ? (
                <button
                  type="button"
                  onClick={() => setCroppedPhoto(null)}
                  className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear Photo
                </button>
              ) : null}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                Organization / Event Title
              </label>
              <input
                type="text"
                value={config.organization}
                onChange={(e) => setConfig((prev) => ({ ...prev, organization: e.target.value }))}
                className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                  Badge / Role Tag
                </label>
                <input
                  type="text"
                  value={config.roleTag}
                  onChange={(e) => setConfig((prev) => ({ ...prev, roleTag: e.target.value }))}
                  className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={config.fullName}
                  onChange={(e) => setConfig((prev) => ({ ...prev, fullName: e.target.value }))}
                  className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                Subtitle / Phone / ID
              </label>
              <input
                type="text"
                value={config.subtitle}
                onChange={(e) => setConfig((prev) => ({ ...prev, subtitle: e.target.value }))}
                className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 outline-none"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                <span>Portrait Size</span>
                <span className="text-blue-600">{config.photoSize}px</span>
              </div>
              <input
                type="range"
                min={180}
                max={650}
                step={10}
                value={config.photoSize}
                onChange={(e) => setConfig((prev) => ({ ...prev, photoSize: Number(e.target.value) }))}
                className="w-full accent-blue-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
                <span>Name Font Size</span>
                <span className="text-blue-600">{config.fontSize}px</span>
              </div>
              <input
                type="range"
                min={24}
                max={84}
                step={2}
                value={config.fontSize}
                onChange={(e) => setConfig((prev) => ({ ...prev, fontSize: Number(e.target.value) }))}
                className="w-full accent-blue-600"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-gray-900">3. Live Preview</h2>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">
              {activePreset.width} × {activePreset.height}
            </span>
          </div>
          <div className="flex justify-center bg-gray-50 rounded-xl p-4 border border-gray-100">
            <canvas
              ref={previewCanvasRef}
              className="w-full max-w-[420px] h-auto rounded-lg border border-gray-200 bg-white shadow-sm"
            />
          </div>
        </div>
      </div>

      {cropModalOpen && rawImageSrc ? (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Crop Portrait Photo"
        >
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
              <h3 className="text-base font-bold text-gray-900">Crop Portrait Photo</h3>
              <button
                type="button"
                onClick={() => setCropModalOpen(false)}
                className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative h-80 bg-gray-900">
              <Cropper
                image={rawImageSrc}
                crop={crop}
                zoom={zoom}
                rotation={rotation}
                aspect={1}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            </div>
            <div className="p-4 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold text-gray-500 mb-1">
                  <span>Zoom</span>
                  <span>{zoom.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.1}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setRotation((r) => r - 10)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                  >
                    <RotateCcw className="w-4 h-4" />
                    -10°
                  </button>
                  <button
                    type="button"
                    onClick={() => setRotation((r) => r + 5)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                  >
                    <RotateCw className="w-4 h-4" />
                    +5°
                  </button>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setCropModalOpen(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleApplyCrop}
                    className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700"
                  >
                    Apply Crop
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default IdCardGenerator;
