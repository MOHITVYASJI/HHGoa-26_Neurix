import { motion } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';
import type { FormatMode, BuilderData, GeneratedCard, ValidationError } from '../../types';
import WorkflowPanel from './WorkflowPanel';
import UploadZone from './UploadZone';
import BuilderForm from './BuilderForm';
import BuilderCardPreview from './BuilderCardPreview';
import PfpFramePreview from './PfpFramePreview';
import ActionButtons from './ActionButtons';
import { useUpload } from '../../hooks/useUpload';
import { useEffect } from 'react';

interface GeneratorProps {
  format: FormatMode;
  setFormat: (f: FormatMode) => void;
  builderData: BuilderData;
  updateField: (field: keyof BuilderData, value: string) => void;
  setPhoto: (preview: string | null, file: File | null) => void;
  refreshBuilderClass: () => void;
  generatedCard: GeneratedCard | null;
  isGenerating: boolean;
  errors: ValidationError[];
  activeStep: number;
  generate: () => void;
  handleDownload: () => void;
  handleShare: () => void;
}

export default function Generator({
  format,
  setFormat,
  builderData,
  updateField,
  setPhoto,
  refreshBuilderClass,
  generatedCard,
  isGenerating,
  errors,
  activeStep,
  generate,
  handleDownload,
  handleShare,
}: GeneratorProps) {
  const upload = useUpload();

  // Sync upload preview to parent
  useEffect(() => {
    if (upload.status === 'preview' && upload.preview) {
      setPhoto(upload.preview, upload.file);
    }
  }, [upload.status, upload.preview, upload.file, setPhoto]);

  return (
    <section id="generator" className="relative py-12 md:py-20 section-glow-top">
      {/* Section background — subtle depth */}
      <div className="absolute inset-0" style={{
        background: `
          radial-gradient(ellipse 80% 40% at 50% 20%, #0B1F1720 0%, transparent 60%),
          linear-gradient(180deg, #020806 0%, #07130F 30%, #0B1F17 50%, #07130F 70%, #020806 100%)
        `
      }} />

      <div className="section-container relative z-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 md:mb-12"
        >
          <h2 className="font-display text-section">
            <span className="text-[#F7F7F0]">YOUR ID. YOUR VIBE.</span>
            <br />
            <span className="text-hh-yellow text-glow-yellow">YOUR FRAME.</span>
          </h2>
          <p className="text-sm text-hh-muted-light font-body mt-2 max-w-md">
            Upload a photo, fill in your details, and generate your premium Hacker House Goa 2026 Builder ID.
          </p>
        </motion.div>

        {/* Format toggle */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setFormat('builder-id')}
            className={`px-5 py-2.5 rounded-xl text-xs font-display tracking-[0.12em] transition-all duration-300 ${
              format === 'builder-id'
                ? 'bg-hh-yellow text-hh-black shadow-neon-yellow'
                : 'border border-hh-card-border bg-hh-card/50 text-hh-muted hover:text-[#F7F7F0] hover:border-hh-card-border-bright'
            }`}
          >
            BUILDER ID CARD
          </button>
          <button
            onClick={() => setFormat('pfp-frame')}
            className={`px-5 py-2.5 rounded-xl text-xs font-display tracking-[0.12em] transition-all duration-300 ${
              format === 'pfp-frame'
                ? 'bg-hh-yellow text-hh-black shadow-neon-yellow'
                : 'border border-hh-card-border bg-hh-card/50 text-hh-muted hover:text-[#F7F7F0] hover:border-hh-card-border-bright'
            }`}
          >
            PFP FRAME
          </button>
        </div>

        {/* Main layout: workflow | form | preview */}
        <div className="grid lg:grid-cols-[140px_1fr_1.1fr] gap-5 lg:gap-6 items-start">
          {/* Workflow panel — hidden on mobile */}
          <div className="hidden lg:block sticky top-24">
            <WorkflowPanel activeStep={activeStep} />
          </div>

          {/* Form column */}
          <div className="space-y-5">
            {/* Mobile workflow (compact) */}
            <div className="lg:hidden">
              <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
                {['UPLOAD', 'CUSTOMIZE', 'GENERATE', 'SHARE'].map((step, i) => (
                  <div
                    key={step}
                    className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-mono tracking-wider transition-all ${
                      i === activeStep
                        ? 'bg-hh-yellow/10 border border-hh-yellow/40 text-hh-yellow shadow-sm'
                        : i < activeStep
                        ? 'bg-hh-green/10 border border-hh-green/20 text-hh-green'
                        : 'border border-hh-card-border text-hh-muted'
                    }`}
                  >
                    <span className="font-bold">{String(i + 1).padStart(2, '0')}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Generator panel with premium border */}
            <div className="card-premium p-5 space-y-5">
              {/* Upload zone */}
              <div>
                <div className="text-[10px] font-mono tracking-[0.2em] text-hh-muted uppercase mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-hh-card border border-hh-card-border flex items-center justify-center text-[9px] text-hh-yellow font-bold">01</span>
                  UPLOAD PHOTO
                </div>
                <UploadZone
                  status={upload.status}
                  preview={upload.preview}
                  error={upload.error}
                  onDrop={upload.handleDrop}
                  onFileSelect={upload.handleFileSelect}
                  onSetDragging={upload.setDragging}
                  onReset={() => {
                    upload.reset();
                    setPhoto(null, null);
                  }}
                  onClearError={upload.clearError}
                />
              </div>

              {/* Neon separator */}
              <div className="neon-separator" />

              {/* Builder form */}
              {format === 'builder-id' && (
                <div>
                  <div className="text-[10px] font-mono tracking-[0.2em] text-hh-muted uppercase mb-3 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-hh-card border border-hh-card-border flex items-center justify-center text-[9px] text-hh-yellow font-bold">02</span>
                    BUILDER DETAILS
                  </div>
                  <BuilderForm
                    data={builderData}
                    errors={errors}
                    onUpdateField={updateField}
                    onRefreshClass={refreshBuilderClass}
                  />
                </div>
              )}

              {/* Neon separator */}
              <div className="neon-separator-bright" />

              {/* Generate button */}
              <button
                onClick={generate}
                disabled={isGenerating}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    GENERATING YOUR ID...
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    GENERATE MY BUILDER ID
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Preview column — visually dominant */}
          <div className="lg:sticky lg:top-24">
            <div className="text-[10px] font-mono tracking-[0.2em] text-hh-muted uppercase mb-3 hidden lg:flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-hh-card border border-hh-card-border flex items-center justify-center text-[9px] text-hh-yellow font-bold">03</span>
              LIVE PREVIEW
            </div>

            {format === 'builder-id' ? (
              <BuilderCardPreview
                data={builderData}
                generatedImageUrl={generatedCard?.format === 'builder-id' ? generatedCard.imageUrl : null}
              />
            ) : (
              <PfpFramePreview
                data={builderData}
                generatedImageUrl={generatedCard?.format === 'pfp-frame' ? generatedCard.imageUrl : null}
              />
            )}

            {/* Action buttons */}
            <ActionButtons
              hasGenerated={!!generatedCard}
              onDownload={handleDownload}
              onShare={handleShare}
            />
          </div>
        </div>
      </div>

      {/* Mobile sticky bottom action bar */}
      {generatedCard && (
        <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-hh-black/95 backdrop-blur-md border-t border-hh-card-border p-3 flex gap-2 safe-area-bottom">
          <button
            onClick={handleDownload}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-hh-card-border bg-hh-darker text-[#F7F7F0] text-xs font-display tracking-wider active:scale-95 transition-transform"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            DOWNLOAD PNG
          </button>
          <button
            onClick={handleShare}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-hh-pink text-white text-xs font-display tracking-wider active:scale-95 transition-transform shadow-neon-pink"
          >
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            SHARE ID
          </button>
        </div>
      )}
    </section>
  );
}
