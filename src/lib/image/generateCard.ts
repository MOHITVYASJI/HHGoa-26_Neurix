import type { BuilderData } from '../../types';
import { ASSETS } from '../assets';


function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export async function generateBuilderCard(data: BuilderData): Promise<Blob> {
  // Load the template image first to get its exact dimensions
  const templateImg = await loadImage(ASSETS.cardTemplate);
  const W = templateImg.naturalWidth;
  const H = templateImg.naturalHeight;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas context unavailable');

  const cx = W / 2;
  const builderId = `HHG26-${String(hashCode(data.fullName || 'BUILDER') % 10000).padStart(4, '0')}`;

  // ============================================
  // 1. DRAW THE TEMPLATE IMAGE AS-IS
  // ============================================
  ctx.drawImage(templateImg, 0, 0, W, H);

  // ============================================
  // 2. USER PHOTO — draw inside the neon circle
  // ============================================
  // The circle center is approximately at center-x, ~37% from top
  const photoCircleCX = cx;
  const photoCircleCY = H * 0.37;
  const photoRadius = W * 0.23; // matches the circle in the template

  if (data.photo) {
    try {
      const photo = await loadImage(data.photo);
      ctx.save();
      ctx.beginPath();
      ctx.arc(photoCircleCX, photoCircleCY, photoRadius, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      // Cover-fit the photo into the circle
      const imgSize = Math.min(photo.naturalWidth, photo.naturalHeight);
      const sx = (photo.naturalWidth - imgSize) / 2;
      const sy = (photo.naturalHeight - imgSize) / 2;
      ctx.drawImage(photo, sx, sy, imgSize, imgSize,
        photoCircleCX - photoRadius, photoCircleCY - photoRadius,
        photoRadius * 2, photoRadius * 2);
      ctx.restore();
    } catch {
      // Leave the empty circle as-is from template
    }
  }

  // ============================================
  // 3. COVER PLACEHOLDER TEXT with dark background, then draw user's text
  // ============================================
  // We need to paint over "YOUR NAME", "YOUR STACK • YOUR ROLE • YOUR TEAM",
  // "AUTONOMOUS ARCHITECT", and "HHG26-0427" areas

  // --- YOUR NAME area ---
  const nameY = H * 0.595;
  const nameAreaH = H * 0.065;
  // Dark cover matching the background
  ctx.fillStyle = '#0c0e14';
  ctx.fillRect(W * 0.05, nameY - nameAreaH * 0.3, W * 0.9, nameAreaH);

  // Draw user's name
  const displayName = (data.fullName || 'YOUR NAME').toUpperCase();
  let nameSize = Math.round(W * 0.075);
  ctx.font = `bold italic ${nameSize}px "Bebas Neue", Impact, sans-serif`;
  ctx.textAlign = 'center';
  // Auto-size if too long
  while (ctx.measureText(displayName).width > W * 0.85 && nameSize > W * 0.03) {
    nameSize -= 2;
    ctx.font = `bold italic ${nameSize}px "Bebas Neue", Impact, sans-serif`;
  }
  ctx.fillStyle = '#F7F7F0';
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 6;
  ctx.fillText(displayName, cx, nameY + nameAreaH * 0.5);
  ctx.restore();

  // --- STACK / ROLE / TEAM pill area ---
  const stackY = H * 0.685;
  const stackAreaH = H * 0.04;
  ctx.fillStyle = '#0c0e14';
  ctx.fillRect(W * 0.1, stackY - stackAreaH * 0.6, W * 0.8, stackAreaH);

  const stackParts = [
    data.stackRole || 'YOUR STACK',
    data.teamCompany || ''
  ].filter(Boolean).join(' • ').toUpperCase();

  // Yellow bordered pill
  let stackFontSize = Math.round(W * 0.025);
  ctx.font = `bold ${stackFontSize}px "Bebas Neue", Impact, sans-serif`;
  const stackTextWidth = ctx.measureText(stackParts).width;
  const pillW = stackTextWidth + W * 0.04;
  const pillH = stackAreaH * 0.85;
  const pillX = cx - pillW / 2;
  const pillY = stackY - stackAreaH * 0.5;

  ctx.strokeStyle = '#DFFF00';
  ctx.lineWidth = Math.max(2, W * 0.002);
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, 4);
  ctx.stroke();
  ctx.fillStyle = '#DFFF0008';
  ctx.fill();

  ctx.fillStyle = '#DFFF00';
  ctx.textAlign = 'center';
  ctx.fillText(stackParts, cx, stackY + stackAreaH * 0.05);

  // --- BUILDER CLASS area ---
  const classLabelY = H * 0.75;
  const classNameY = H * 0.81;
  const classAreaH = H * 0.09;
  ctx.fillStyle = '#0c0e14';
  ctx.fillRect(W * 0.05, classLabelY - classAreaH * 0.15, W * 0.9, classAreaH);

  // "BUILDER CLASS" label
  ctx.font = `${Math.round(W * 0.016)}px "Space Mono", "Courier New", monospace`;
  ctx.fillStyle = '#8aaa96';
  ctx.textAlign = 'center';
  ctx.fillText('BUILDER CLASS', cx, classLabelY + W * 0.01);

  // Class name
  const className = (data.builderClass || 'AUTONOMOUS ARCHITECT').toUpperCase();
  let classFontSize = Math.round(W * 0.048);
  ctx.font = `bold italic ${classFontSize}px "Bebas Neue", Impact, sans-serif`;
  while (ctx.measureText(`⚡  ${className}  ⚡`).width > W * 0.85 && classFontSize > W * 0.025) {
    classFontSize -= 2;
    ctx.font = `bold italic ${classFontSize}px "Bebas Neue", Impact, sans-serif`;
  }
  ctx.fillStyle = '#DFFF00';
  ctx.save();
  ctx.shadowColor = '#DFFF0040';
  ctx.shadowBlur = 10;
  ctx.fillText(`⚡  ${className}  ⚡`, cx, classNameY + W * 0.01);
  ctx.restore();

  // --- BUILDER ID in footer ---
  const footerIdY = H * 0.945;
  const footerIdW = W * 0.35;
  ctx.fillStyle = '#0c0e14';
  ctx.fillRect(cx - footerIdW / 2, footerIdY - H * 0.018, footerIdW, H * 0.025);

  ctx.font = `${Math.round(W * 0.014)}px "Space Mono", "Courier New", monospace`;
  ctx.fillStyle = '#8aaa96';
  ctx.textAlign = 'center';
  ctx.fillText(`BUILDER ID • ${builderId}`, cx, footerIdY);

  // ============================================
  // EXPORT
  // ============================================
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
