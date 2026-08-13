import { useState, useCallback } from 'react';
import type { UploadState } from '../types';
import {
  validateImageFile,
  isHeicFile,
  convertHeicToJpeg,
} from '../lib/validation/imageValidation';

const initialState: UploadState = {
  status: 'idle',
  preview: null,
  file: null,
  error: null,
};

export function useUpload() {
  const [state, setState] = useState<UploadState>(initialState);

  const processFile = useCallback(async (file: File) => {
    // Validate
    const validation = validateImageFile(file);
    if (!validation.valid) {
      setState({
        status: 'error',
        preview: null,
        file: null,
        error: validation.error || 'Invalid file',
      });
      return;
    }

    setState(prev => ({ ...prev, status: 'processing', error: null }));

    try {
      let processedFile = file;

      // Convert HEIC if needed
      if (isHeicFile(file)) {
        const convertedBlob = await convertHeicToJpeg(file);
        processedFile = new File([convertedBlob], file.name.replace(/\.heic$/i, '.jpg'), {
          type: 'image/jpeg',
        });
      }

      // Create preview
      const preview = URL.createObjectURL(processedFile);

      // Validate dimensions
      await new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          if (img.naturalWidth < 100 || img.naturalHeight < 100) {
            reject(new Error('Image is too small. Please use an image at least 100×100 pixels.'));
          }
          resolve();
        };
        img.onerror = () => reject(new Error('Could not load this image. Please try another.'));
        img.src = preview;
      });

      setState({
        status: 'preview',
        preview,
        file: processedFile,
        error: null,
      });
    } catch (err) {
      setState({
        status: 'error',
        preview: null,
        file: null,
        error: err instanceof Error ? err.message : 'Failed to process image',
      });
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const file = e.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [processFile]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) processFile(file);
    },
    [processFile]
  );

  const setDragging = useCallback((dragging: boolean) => {
    setState(prev => {
      if (prev.status === 'preview') return prev;
      return { ...prev, status: dragging ? 'dragging' : 'idle' };
    });
  }, []);

  const reset = useCallback(() => {
    setState(prev => {
      if (prev.preview) URL.revokeObjectURL(prev.preview);
      return initialState;
    });
  }, []);

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, status: 'idle', error: null }));
  }, []);

  return {
    ...state,
    handleDrop,
    handleFileSelect,
    setDragging,
    reset,
    clearError,
    processFile,
  };
}
