export const ID_CARD_TEMPLATES = {
  'event-badge': {
    label: 'Event Delegate Badge (800 × 1200)',
    width: 800,
    height: 1200,
    defaultPhotoSize: 340,
  },
  'corporate-id': {
    label: 'Staff / Corporate ID Card (800 × 1100)',
    width: 800,
    height: 1100,
    defaultPhotoSize: 320,
  },
  'story-frame': {
    label: 'Social Story Poster (1080 × 1920)',
    width: 1080,
    height: 1920,
    defaultPhotoSize: 520,
  },
  'square-post': {
    label: 'Square Profile Card (1080 × 1080)',
    width: 1080,
    height: 1080,
    defaultPhotoSize: 380,
  },
};

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawDefaultSilhouette(ctx, x, y, size) {
  ctx.fillStyle = '#e5e7eb';
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = '#9ca3af';
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size * 0.36, size * 0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size * 0.92, size * 0.34, Math.PI, 0);
  ctx.fill();
}

export async function renderIdCardCanvas(
  canvas,
  config,
  photoUrl = null,
  fontFamily = 'Inter, sans-serif',
) {
  const preset = ID_CARD_TEMPLATES[config.template] || ID_CARD_TEMPLATES['event-badge'];
  let width = preset.width;
  let height = preset.height;

  let bgImg = null;
  if (config.customBgUrl) {
    bgImg = await loadImage(config.customBgUrl);
    width = bgImg.width || preset.width;
    height = bgImg.height || preset.height;
  }

  const photoImg = photoUrl ? await loadImage(photoUrl) : null;

  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const accent = config.accentColor || '#2563eb';

  if (bgImg) {
    ctx.drawImage(bgImg, 0, 0, width, height);
  } else {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    const headerHeight = Math.round(height * 0.23);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, width, headerHeight);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.beginPath();
    ctx.arc(width * 0.88, headerHeight * 0.25, headerHeight * 0.7, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 18, width - 36, height - 36);

    ctx.fillStyle = accent;
    ctx.fillRect(0, height - 18, width, 18);
  }

  if (!bgImg && config.organization.trim()) {
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = `700 ${Math.round(config.fontSize * 0.78)}px ${fontFamily}`;
    ctx.fillText(config.organization.trim(), width / 2, Math.round(height * 0.1));
  }

  const photoSize = Math.min(config.photoSize, Math.round(width * 0.75));
  const photoX = Math.round((width - photoSize) / 2);
  const photoY = Math.round(height * 0.2);

  ctx.save();
  if (config.photoShape === 'circle') {
    ctx.beginPath();
    ctx.arc(photoX + photoSize / 2, photoY + photoSize / 2, photoSize / 2, 0, Math.PI * 2);
    ctx.closePath();
  } else if (config.photoShape === 'rounded') {
    drawRoundedRect(ctx, photoX, photoY, photoSize, photoSize, 28);
  } else {
    ctx.beginPath();
    ctx.rect(photoX, photoY, photoSize, photoSize);
    ctx.closePath();
  }
  ctx.clip();
  if (photoImg) {
    ctx.drawImage(photoImg, photoX, photoY, photoSize, photoSize);
  } else {
    drawDefaultSilhouette(ctx, photoX, photoY, photoSize);
  }
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 10;
  if (config.photoShape === 'circle') {
    ctx.beginPath();
    ctx.arc(photoX + photoSize / 2, photoY + photoSize / 2, photoSize / 2, 0, Math.PI * 2);
    ctx.stroke();
  } else if (config.photoShape === 'rounded') {
    drawRoundedRect(ctx, photoX, photoY, photoSize, photoSize, 28);
    ctx.stroke();
  } else {
    ctx.strokeRect(photoX, photoY, photoSize, photoSize);
  }
  ctx.restore();

  const textStartY = photoY + photoSize + Math.round(height * 0.08);
  ctx.textAlign = 'center';

  if (config.roleTag.trim()) {
    const badgeW = Math.min(width - 120, Math.max(220, config.roleTag.length * 20 + 64));
    const badgeH = 54;
    const badgeX = (width - badgeW) / 2;
    const badgeY = textStartY - 38;
    ctx.fillStyle = `${accent}1a`;
    drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 27);
    ctx.fill();

    ctx.fillStyle = accent;
    ctx.font = `700 ${Math.round(config.fontSize * 0.52)}px ${fontFamily}`;
    ctx.fillText(config.roleTag.trim().toUpperCase(), width / 2, badgeY + 36);
  }

  ctx.fillStyle = '#111827';
  ctx.font = `700 ${config.fontSize}px ${fontFamily}`;
  ctx.fillText(config.fullName || 'Your Name', width / 2, textStartY + 72);

  if (config.subtitle.trim()) {
    ctx.fillStyle = '#4b5563';
    ctx.font = `500 ${Math.round(config.fontSize * 0.65)}px ${fontFamily}`;
    ctx.fillText(config.subtitle.trim(), width / 2, textStartY + 132);
  }
}

export async function createCroppedDataUrl(imageSrc, croppedAreaPixels, rotation = 0) {
  const img = await loadImage(imageSrc);
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 600;
  const ctx = canvas.getContext('2d');
  if (!ctx) return imageSrc;

  if (!croppedAreaPixels) {
    ctx.drawImage(img, 0, 0, 600, 600);
    return canvas.toDataURL('image/png');
  }

  if (rotation !== 0) {
    const rotCanvas = document.createElement('canvas');
    const rad = (rotation * Math.PI) / 180;
    const sin = Math.abs(Math.sin(rad));
    const cos = Math.abs(Math.cos(rad));
    rotCanvas.width = Math.round(img.width * cos + img.height * sin);
    rotCanvas.height = Math.round(img.width * sin + img.height * cos);
    const rCtx = rotCanvas.getContext('2d');
    rCtx.translate(rotCanvas.width / 2, rotCanvas.height / 2);
    rCtx.rotate(rad);
    rCtx.drawImage(img, -img.width / 2, -img.height / 2);
    ctx.drawImage(
      rotCanvas,
      croppedAreaPixels.x,
      croppedAreaPixels.y,
      croppedAreaPixels.width,
      croppedAreaPixels.height,
      0,
      0,
      600,
      600,
    );
  } else {
    ctx.drawImage(
      img,
      croppedAreaPixels.x,
      croppedAreaPixels.y,
      croppedAreaPixels.width,
      croppedAreaPixels.height,
      0,
      0,
      600,
      600,
    );
  }
  return canvas.toDataURL('image/png');
}
