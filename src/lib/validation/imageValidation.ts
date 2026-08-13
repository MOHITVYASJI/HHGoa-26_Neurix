import { UPLOAD_CONFIG } from '../constants';

export interface ImageValidationResult {
  valid: boolean;
  error?: string;
}

export function validateImageFile(file: File): ImageValidationResult {
  // Check file size
  if (file.size > UPLOAD_CONFIG.maxSizeBytes) {
    return {
      valid: false,
      error: `This image is too large. Please choose an image under ${UPLOAD_CONFIG.maxSizeMB}MB.`,
    };
  }

  // Check MIME type
  const isHeic = file.name.toLowerCase().endsWith('.heic') || file.name.toLowerCase().endsWith('.heif');
  if (!UPLOAD_CONFIG.acceptedTypes.includes(file.type) && !isHeic) {
    return {
      valid: false,
      error: 'Unsupported format. Please use JPG, PNG, WEBP, or HEIC.',
    };
  }

  return { valid: true };
}

export function validateImageDimensions(
  width: number,
  height: number
): ImageValidationResult {
  if (width < 100 || height < 100) {
    return {
      valid: false,
      error: 'Image is too small. Please use an image at least 100×100 pixels.',
    };
  }
  if (width > 8000 || height > 8000) {
    return {
      valid: false,
      error: 'Image is too large. Please use an image under 8000×8000 pixels.',
    };
  }
  return { valid: true };
}

export function isHeicFile(file: File): boolean {
  return (
    file.type === 'image/heic' ||
    file.type === 'image/heif' ||
    file.name.toLowerCase().endsWith('.heic') ||
    file.name.toLowerCase().endsWith('.heif')
  );
}

export async function convertHeicToJpeg(file: File): Promise<Blob> {
  try {
    const heic2any = (await import('heic2any')).default;
    const result = await heic2any({
      blob: file,
      toType: 'image/jpeg',
      quality: 0.9,
    });
    if (Array.isArray(result)) {
      return result[0];
    }
    return result;
  } catch {
    throw new Error('Could not convert HEIC image. Please try a JPG or PNG instead.');
  }
}
