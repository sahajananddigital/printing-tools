import { describe, it, expect, vi } from 'vitest';
import { ID_CARD_TEMPLATES, renderIdCardCanvas } from './idCardRenderer';

describe('idCardRenderer', () => {
  it('defines four preset card and poster plans with valid dimensions', () => {
    expect(Object.keys(ID_CARD_TEMPLATES)).toEqual([
      'event-badge',
      'corporate-id',
      'story-frame',
      'square-post',
    ]);
    expect(ID_CARD_TEMPLATES['square-post'].width).toBe(1080);
    expect(ID_CARD_TEMPLATES['square-post'].height).toBe(1080);
  });

  it('renders template dimensions and text onto a canvas', async () => {
    const fillText = vi.fn();
    const fakeCtx = {
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 0,
      font: '',
      textAlign: '',
      fillRect: vi.fn(),
      strokeRect: vi.fn(),
      beginPath: vi.fn(),
      arc: vi.fn(),
      arcTo: vi.fn(),
      moveTo: vi.fn(),
      rect: vi.fn(),
      closePath: vi.fn(),
      fill: vi.fn(),
      stroke: vi.fn(),
      clip: vi.fn(),
      save: vi.fn(),
      restore: vi.fn(),
      fillText,
      drawImage: vi.fn(),
    };
    const fakeCanvas = {
      width: 0,
      height: 0,
      getContext: () => fakeCtx,
    };

    await renderIdCardCanvas(fakeCanvas, {
      template: 'corporate-id',
      accentColor: '#2563eb',
      organization: 'Acme Corp',
      roleTag: 'Engineer',
      fullName: 'Alex Morgan',
      subtitle: 'ID #1042',
      photoShape: 'circle',
      photoSize: 320,
      fontSize: 48,
      customBgUrl: null,
    });

    expect(fakeCanvas.width).toBe(800);
    expect(fakeCanvas.height).toBe(1100);
    expect(fillText).toHaveBeenCalledWith('Alex Morgan', 400, expect.any(Number));
  });
});
