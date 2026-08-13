import { useState, useCallback } from 'react';
import type { BuilderData, FormatMode, GeneratedCard, ToastMessage } from '../types';
import { generateBuilderClass, getRandomBuilderClass } from '../lib/builderClass';
import { generateBuilderCard } from '../lib/image/generateCard';
import { generatePfpFrame } from '../lib/image/generatePfp';
import { validateBuilderForm } from '../lib/validation/formValidation';
import { downloadPng } from '../lib/sharing/downloadPng';
import { shareToX } from '../lib/sharing/shareToX';
import { SHARE_CAPTION } from '../lib/constants';

const initialBuilderData: BuilderData = {
  fullName: '',
  stackRole: '',
  teamCompany: '',
  builderClass: '',
  photo: null,
  photoFile: null,
};

export function useGenerator() {
  const [format, setFormat] = useState<FormatMode>('builder-id');
  const [builderData, setBuilderData] = useState<BuilderData>(initialBuilderData);
  const [generatedCard, setGeneratedCard] = useState<GeneratedCard | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errors, setErrors] = useState<{ field: string; message: string }[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [activeStep, setActiveStep] = useState(0);

  const addToast = useCallback((type: ToastMessage['type'], message: string) => {
    const id = Date.now().toString(36);
    setToasts(prev => [...prev, { id, type, message, duration: 4000 }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const updateField = useCallback((field: keyof BuilderData, value: string | null) => {
    setBuilderData(prev => {
      const updated = { ...prev, [field]: value };

      // Auto-generate builder class when name + stack change
      if ((field === 'fullName' || field === 'stackRole') && updated.fullName && updated.stackRole) {
        if (!prev.builderClass || field === 'fullName' || field === 'stackRole') {
          updated.builderClass = generateBuilderClass(updated.fullName, updated.stackRole);
        }
      }

      return updated;
    });
    // Clear error for this field
    setErrors(prev => prev.filter(e => e.field !== field));
  }, []);

  const setPhoto = useCallback((preview: string | null, file: File | null) => {
    setBuilderData(prev => ({ ...prev, photo: preview, photoFile: file }));
    setErrors(prev => prev.filter(e => e.field !== 'photo'));
    if (preview) setActiveStep(1);
  }, []);

  const refreshBuilderClass = useCallback(() => {
    setBuilderData(prev => ({
      ...prev,
      builderClass: getRandomBuilderClass(prev.builderClass),
    }));
  }, []);

  const generate = useCallback(async () => {
    // Validate
    const validationErrors = validateBuilderForm(builderData);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      addToast('error', validationErrors[0].message);
      return;
    }

    // Ensure builder class exists
    if (!builderData.builderClass) {
      setBuilderData(prev => ({
        ...prev,
        builderClass: generateBuilderClass(prev.fullName, prev.stackRole),
      }));
    }

    setIsGenerating(true);
    setActiveStep(2);
    setErrors([]);

    try {
      const blob = format === 'builder-id'
        ? await generateBuilderCard(builderData)
        : await generatePfpFrame(builderData);

      const imageUrl = URL.createObjectURL(blob);
      const id = `hh26-${builderData.fullName.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString(36)}`;

      setGeneratedCard({
        id,
        imageUrl,
        imageBlob: blob,
        builderData: { ...builderData },
        format,
        createdAt: new Date().toISOString(),
      });

      setActiveStep(3);
      addToast('success', 'Your HH Goa ID is ready! 🎉');
    } catch (err) {
      addToast('error', err instanceof Error ? err.message : 'Generation failed. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }, [builderData, format, addToast]);

  const handleDownload = useCallback(() => {
    if (!generatedCard?.imageBlob) {
      addToast('error', 'No image to download. Generate your ID first.');
      return;
    }
    downloadPng(generatedCard.imageBlob, generatedCard.builderData.fullName);
    addToast('success', 'Image downloaded! 📥');
  }, [generatedCard, addToast]);

  const handleShare = useCallback(() => {
    shareToX(SHARE_CAPTION);
    addToast('info', 'Share window opened! Don\'t forget #FrameInGoa 🌴');
  }, [addToast]);

  const resetGenerator = useCallback(() => {
    if (generatedCard?.imageUrl) {
      URL.revokeObjectURL(generatedCard.imageUrl);
    }
    setGeneratedCard(null);
    setActiveStep(0);
  }, [generatedCard]);

  return {
    format,
    setFormat,
    builderData,
    updateField,
    setPhoto,
    refreshBuilderClass,
    generatedCard,
    isGenerating,
    errors,
    toasts,
    removeToast,
    activeStep,
    generate,
    handleDownload,
    handleShare,
    resetGenerator,
  };
}
