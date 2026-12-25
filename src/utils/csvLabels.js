import { PDFDocument, PageSizes } from 'pdf-lib';

export const LABEL_PRESETS = {
  'a4-3x8': {
    label: 'A4 Standard (3 × 8 — 24 labels)',
    columns: 3,
    rows: 8,
    fontSize: 64,
    lineHeight: 82,
  },
  'a4-2x5': {
    label: 'A4 Large Shipping (2 × 5 — 10 labels)',
    columns: 2,
    rows: 5,
    fontSize: 78,
    lineHeight: 98,
  },
  'a4-4x10': {
    label: 'A4 Compact Address (4 × 10 — 40 labels)',
    columns: 4,
    rows: 10,
    fontSize: 48,
    lineHeight: 62,
  },
};

export function parseCsvText(text, skipHeader = false) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        cell += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      row.push(cell.trim());
      cell = '';
    } else if (char === '\r' && next === '\n') {
      row.push(cell.trim());
      rows.push(row);
      row = [];
      cell = '';
      i++;
    } else if (char === '\n' || char === '\r') {
      row.push(cell.trim());
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += char;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    rows.push(row);
  }

  const nonEmpty = rows.filter((r) => r.some((c) => c.length > 0));
  if (skipHeader && nonEmpty.length > 1) {
    return nonEmpty.slice(1);
  }
  return nonEmpty;
}

export function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let currentLine = '';

  words.forEach((word) => {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    const testWidth = ctx.measureText(testLine).width;

    if (testWidth > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  });

  if (currentLine) lines.push(currentLine);
  return lines;
}

export function drawLabelsOnCanvas(canvas, rowsData, options, pageIndex = 0) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const columns = Math.max(1, options.columns);
  const rows = Math.max(1, options.rows);
  const perPage = columns * rows;
  const pageRows = rowsData.slice(pageIndex * perPage, (pageIndex + 1) * perPage);

  ctx.fillStyle = options.textColor || '#111827';
  ctx.font = `700 ${options.fontSize}px ${options.fontFamily}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const totalColumnMargins = (columns - 1) * options.columnGap;
  const labelWidth = (canvas.width - totalColumnMargins) / columns;
  const usableHeight = canvas.height - options.topMargin - options.bottomMargin;
  const labelHeight = usableHeight / rows;
  const maxLineWidth = labelWidth * 0.88;

  pageRows.forEach((row, index) => {
    const col = index % columns;
    const rowNum = Math.floor(index / columns);

    const x = col * (labelWidth + options.columnGap) + labelWidth / 2;
    const y = options.topMargin + rowNum * labelHeight + labelHeight / 2;

    const text = row.filter(Boolean).join(' ').trim();
    if (!text) return;

    const lines = wrapText(ctx, text, maxLineWidth);
    const startY = y - ((lines.length - 1) * options.lineHeight) / 2;

    if (options.showBorders) {
      const labelX = col * (labelWidth + options.columnGap);
      const labelY = options.topMargin + rowNum * labelHeight;
      ctx.strokeStyle = '#d1d5db';
      ctx.lineWidth = 2;
      ctx.strokeRect(labelX, labelY, labelWidth, labelHeight);
    }

    lines.forEach((line, i) => {
      ctx.fillText(line, x, startY + i * options.lineHeight);
    });
  });
}

export async function buildLabelsPdfBytes(pagePngBytesList) {
  const pdfDoc = await PDFDocument.create();
  for (const pngBytes of pagePngBytesList) {
    const page = pdfDoc.addPage(PageSizes.A4);
    const { width, height } = page.getSize();
    const img = await pdfDoc.embedPng(pngBytes);
    page.drawImage(img, { x: 0, y: 0, width, height });
  }
  return pdfDoc.save();
}
