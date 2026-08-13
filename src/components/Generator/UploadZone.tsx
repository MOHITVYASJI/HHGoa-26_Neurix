import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, ImageIcon, X as XIcon, RotateCcw } from 'lucide-react';
import { UPLOAD_CONFIG } from '../../lib/constants';

interface UploadZoneProps {
  status: string;
  preview: string | null;
  error: string | null;
  onDrop: (e: React.DragEvent) => void;
  onFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSetDragging: (d: boolean) => void;
  onReset: () => void;
  onClearError: () => void;
}

export default function UploadZone({
  status,
  preview,
  error,
  onDrop,
  onFileSelect,
  onSetDragging,
  onReset,
  onClearError,
}: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const isDragging = status === 'dragging';
  const isProcessing = status === 'processing';
  const hasPreview = status === 'preview' && preview;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onSetDragging(true);
  };
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onSetDragging(false);
  };

  if (hasPreview) {
    return (
      <div className="relative rounded-xl overflow-hidden border border-hh-card-border-bright bg-hh-darker group">
        <img
          src={preview}
          alt="Upload preview"
          className="w-full h-44 object-cover"
        />
        {/* Overlay actions */}
        <div className="absolute inset-0 bg-hh-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button
            onClick={() => inputRef.current?.click()}
            className="p-2.5 rounded-lg bg-hh-card/90 border border-hh-card-border text-hh-muted-light hover:text-hh-yellow hover:border-hh-yellow/30 transition-all"
            aria-label="Replace photo"
          >
            <RotateCcw size={16} />
          </button>
          <button
            onClick={onReset}
            className="p-2.5 rounded-lg bg-hh-card/90 border border-hh-card-border text-hh-muted-light hover:text-hh-pink hover:border-hh-pink/30 transition-all"
            aria-label="Remove photo"
          >
            <XIcon size={16} />
          </button>
        </div>
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-hh-black/80 to-transparent p-3 flex items-center justify-between">
          <span className="text-[10px] font-mono text-hh-green flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-hh-green animate-pulse" />
            Photo ready
          </span>
          <button
            onClick={onReset}
            className="text-[10px] font-mono text-hh-muted hover:text-hh-pink transition-colors"
          >
            Remove
          </button>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={UPLOAD_CONFIG.acceptedExtensions}
          onChange={onFileSelect}
          className="hidden"
        />
      </div>
    );
  }

  return (
    <div>
      <div
        onDragOver={handleDragOver}
        onDragEnter={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click(); }}
        aria-label="Upload your photo"
        className={`upload-zone rounded-xl cursor-pointer p-6 sm:p-8 flex flex-col items-center justify-center text-center min-h-[160px] transition-all duration-300 ${
          isDragging ? 'drag-active' : ''
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={UPLOAD_CONFIG.acceptedExtensions}
          onChange={(e) => { onFileSelect(e); onClearError(); }}
          className="hidden"
          aria-hidden="true"
        />

        {isProcessing ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          >
            <Upload size={30} className="text-hh-yellow" />
          </motion.div>
        ) : (
          <motion.div
            animate={isDragging ? { scale: 1.1, y: -4 } : { scale: 1, y: 0 }}
            className="mb-3"
          >
            <div className={`w-14 h-14 rounded-xl border flex items-center justify-center transition-all ${
              isDragging ? 'border-hh-yellow bg-hh-yellow/10' : 'border-hh-card-border bg-hh-card'
            }`}>
              <ImageIcon
                size={24}
                className={`transition-colors ${isDragging ? 'text-hh-yellow' : 'text-hh-muted'}`}
              />
            </div>
          </motion.div>
        )}

        <p className="font-display text-sm tracking-wider text-[#F7F7F0] mb-1">
          {isDragging ? 'DROP IT HERE!' : 'DRAG & DROP YOUR PHOTO HERE'}
        </p>
        <p className="text-[11px] font-body text-hh-muted">
          OR <span className="text-hh-yellow underline underline-offset-2 cursor-pointer font-medium">CLICK TO BROWSE</span>
        </p>
        <p className="text-[9px] font-mono text-hh-muted/50 mt-3 tracking-wider">
          {UPLOAD_CONFIG.displayTypes} · MAX {UPLOAD_CONFIG.maxSizeMB}MB
        </p>
      </div>

      {/* Error display */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 flex items-center gap-2 text-xs text-hh-pink font-body bg-hh-pink/5 border border-hh-pink/20 rounded-lg px-3 py-2"
        >
          <span>⚠</span>
          <span className="flex-1">{error}</span>
          <button onClick={onClearError} className="text-hh-pink/60 hover:text-hh-pink shrink-0">
            <XIcon size={12} />
          </button>
        </motion.div>
      )}
    </div>
  );
}
