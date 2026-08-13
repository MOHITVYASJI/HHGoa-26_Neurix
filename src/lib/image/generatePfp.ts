import type { BuilderData } from '../../types';

const SCALE = 3;
const SIZE = 400 * SCALE; // 1200x1200

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = src;
  });
}

export async function generatePfpFrame(data: BuilderData): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas context unavailable');

  const cx = SIZE / 2;
  const cy = SIZE / 2;

  // ============ BACKGROUND ============
  const bgGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, SIZE / 2);
  bgGrad.addColorStop(0, '#0d1a2e');
  bgGrad.addColorStop(0.7, '#020806');
  bgGrad.addColorStop(1, '#020806');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // Neon glow background
  const glowGrad = ctx.createRadialGradient(cx, cy, SIZE * 0.15, cx, cy, SIZE * 0.45);
  glowGrad.addColorStop(0, '#FF167815');
  glowGrad.addColorStop(0.5, '#DFFF0008');
  glowGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = glowGrad;
  ctx.fillRect(0, 0, SIZE, SIZE);

  // ============ USER PHOTO (center circle) ============
  const photoRadius = SIZE * 0.32;

  if (data.photo) {
    try {
      const photo = await loadImage(data.photo);
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, photoRadius, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      const imgSize = Math.min(photo.naturalWidth, photo.naturalHeight);
      const sx = (photo.naturalWidth - imgSize) / 2;
      const sy = (photo.naturalHeight - imgSize) / 2;
      ctx.drawImage(photo, sx, sy, imgSize, imgSize, cx - photoRadius, cy - photoRadius, photoRadius * 2, photoRadius * 2);
      ctx.restore();
    } catch {
      ctx.beginPath();
      ctx.arc(cx, cy, photoRadius, 0, Math.PI * 2);
      ctx.fillStyle = '#0B1F17';
      ctx.fill();
    }
  }

  // ============ NEON RING ============
  // Outer glow
  ctx.save();
  ctx.shadowColor = '#DFFF00';
  ctx.shadowBlur = 25 * SCALE;
  ctx.beginPath();
  ctx.arc(cx, cy, photoRadius + 6 * SCALE, 0, Math.PI * 2);
  ctx.strokeStyle = '#DFFF00';
  ctx.lineWidth = 4 * SCALE;
  ctx.stroke();
  ctx.restore();

  // Inner accent ring
  ctx.beginPath();
  ctx.arc(cx, cy, photoRadius + 14 * SCALE, 0, Math.PI * 2);
  ctx.strokeStyle = '#FF167840';
  ctx.lineWidth = 1.5 * SCALE;
  ctx.stroke();

  // Outer accent ring
  ctx.beginPath();
  ctx.arc(cx, cy, photoRadius + 22 * SCALE, 0, Math.PI * 2);
  ctx.strokeStyle = '#18E8FF20';
  ctx.lineWidth = 1 * SCALE;
  ctx.stroke();

  // ============ BRANDING TEXT (curved around ring) ============
  // Top: "HACKER HOUSE GOA"
  ctx.save();
  ctx.font = `bold ${12 * SCALE}px "Bebas Neue", Impact, sans-serif`;
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  const topTextRadius = photoRadius + 35 * SCALE;
  const topText = 'HACKER HOUSE GOA';
  const topAngleSpan = Math.PI * 0.6;
  const topStartAngle = -Math.PI / 2 - topAngleSpan / 2;
  for (let i = 0; i < topText.length; i++) {
    const angle = topStartAngle + (i / (topText.length - 1)) * topAngleSpan;
    const tx = cx + Math.cos(angle) * topTextRadius;
    const ty = cy + Math.sin(angle) * topTextRadius;
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(angle + Math.PI / 2);
    ctx.fillText(topText[i], 0, 0);
    ctx.restore();
  }
  ctx.restore();

  // Bottom: "2026 · #FRAMEINGOA"
  ctx.save();
  ctx.font = `bold ${10 * SCALE}px "Space Grotesk", sans-serif`;
  ctx.fillStyle = '#DFFF00';
  const botTextRadius = photoRadius + 35 * SCALE;
  const botText = '2026 · #FRAMEINGOA';
  const botAngleSpan = Math.PI * 0.55;
  const botStartAngle = Math.PI / 2 - botAngleSpan / 2;
  for (let i = 0; i < botText.length; i++) {
    const angle = botStartAngle + (i / (botText.length - 1)) * botAngleSpan;
    const tx = cx + Math.cos(angle) * botTextRadius;
    const ty = cy + Math.sin(angle) * botTextRadius;
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(angle - Math.PI / 2);
    ctx.fillText(botText[i], 0, 0);
    ctx.restore();
  }
  ctx.restore();

  // ============ CORNER DECORATIONS ============
  // Small palm/tropical icons at corners
  const cornerOffset = 30 * SCALE;
  ctx.font = `${16 * SCALE}px sans-serif`;
  ctx.fillText('🌴', cornerOffset, cornerOffset + 16 * SCALE);
  ctx.fillText('🌴', SIZE - cornerOffset - 16 * SCALE, cornerOffset + 16 * SCALE);
  ctx.fillText('⚡', cornerOffset, SIZE - cornerOffset);
  ctx.fillText('🌊', SIZE - cornerOffset - 16 * SCALE, SIZE - cornerOffset);

  // ============ EXPORT ============
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Canvas export failed'));
      },
      'image/png',
      1.0
    );
  });
}
