import { describe, it, expect } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { parseCsvText, wrapText, buildLabelsPdfBytes } from './csvLabels';

describe('csvLabels utilities', () => {
  it('parses quoted and unquoted CSV rows and optionally skips header', () => {
    const raw = 'Name,Address,Phone\n"Alex, Morgan","420 Market St",555-0100\nPriya Patel,MG Road,555-0101\n';
    expect(parseCsvText(raw, false)).toHaveLength(3);
    const withoutHeader = parseCsvText(raw, true);
    expect(withoutHeader).toHaveLength(2);
    expect(withoutHeader[0][0]).toBe('Alex, Morgan');
  });

  it('wraps long text within maxWidth', () => {
    const fakeCtx = {
      measureText: (text) => ({ width: text.length * 10 }),
    };
    const lines = wrapText(fakeCtx, 'Alex Morgan Market Street San Francisco', 160);
    expect(lines.length).toBeGreaterThan(1);
    expect(lines.join(' ')).toBe('Alex Morgan Market Street San Francisco');
  });

  it('creates an A4 PDF with one page per PNG sheet', async () => {
    const pngBase64 =
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
    const pngBytes = Uint8Array.from(atob(pngBase64), (c) => c.charCodeAt(0));
    const pdfBytes = await buildLabelsPdfBytes([pngBytes, pngBytes]);
    const doc = await PDFDocument.load(pdfBytes);
    expect(doc.getPageCount()).toBe(2);
  });
});
