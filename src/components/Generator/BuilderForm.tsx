import { User, Code2, Users, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import type { BuilderData, ValidationError } from '../../types';
import { getFieldError } from '../../lib/validation/formValidation';

interface BuilderFormProps {
  data: BuilderData;
  errors: ValidationError[];
  onUpdateField: (field: keyof BuilderData, value: string) => void;
  onRefreshClass: () => void;
}

export default function BuilderForm({ data, errors, onUpdateField, onRefreshClass }: BuilderFormProps) {
  const nameError = getFieldError(errors, 'fullName');
  const stackError = getFieldError(errors, 'stackRole');

  return (
    <div className="space-y-4">
      {/* Full Name */}
      <div>
        <label htmlFor="fullName" className="block text-[9px] font-mono tracking-[0.2em] text-hh-muted uppercase mb-1.5">
          FULL NAME <span className="text-hh-pink/60">*</span>
        </label>
        <div className="relative">
          <input
            id="fullName"
            type="text"
            value={data.fullName}
            onChange={(e) => onUpdateField('fullName', e.target.value)}
            placeholder="Mohit Vyas"
            className={`input-field pr-10 ${nameError ? 'error' : ''}`}
            maxLength={50}
          />
          <User size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-hh-muted/30" />
        </div>
        {nameError && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] text-hh-pink mt-1 font-body">
            {nameError}
          </motion.p>
        )}
      </div>

      {/* Stack / Role */}
      <div>
        <label htmlFor="stackRole" className="block text-[9px] font-mono tracking-[0.2em] text-hh-muted uppercase mb-1.5">
          STACK / ROLE <span className="text-hh-pink/60">*</span>
        </label>
        <div className="relative">
          <input
            id="stackRole"
            type="text"
            value={data.stackRole}
            onChange={(e) => onUpdateField('stackRole', e.target.value)}
            placeholder="AI Developer • Full Stack • Web3"
            className={`input-field pr-10 ${stackError ? 'error' : ''}`}
            maxLength={60}
          />
          <Code2 size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-hh-muted/30" />
        </div>
        {stackError && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] text-hh-pink mt-1 font-body">
            {stackError}
          </motion.p>
        )}
      </div>

      {/* Team / Company (optional) */}
      <div>
        <label htmlFor="teamCompany" className="block text-[9px] font-mono tracking-[0.2em] text-hh-muted uppercase mb-1.5">
          TEAM NAME <span className="text-hh-muted/30">(OPTIONAL)</span>
        </label>
        <div className="relative">
          <input
            id="teamCompany"
            type="text"
            value={data.teamCompany}
            onChange={(e) => onUpdateField('teamCompany', e.target.value)}
            placeholder="WaveHackers"
            className="input-field pr-10"
            maxLength={40}
          />
          <Users size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-hh-muted/30" />
        </div>
      </div>

      {/* Builder Class */}
      <div>
        <label className="block text-[9px] font-mono tracking-[0.2em] text-hh-muted uppercase mb-1.5">
          BUILDER CLASS
        </label>
        <div className="relative flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#040a07] border border-hh-card-border">
            <span className="text-hh-yellow text-sm">⚡</span>
            <span className={`text-sm font-display tracking-wider ${data.builderClass ? 'text-hh-yellow' : 'text-hh-muted/40 italic'}`}
              style={data.builderClass ? { textShadow: '0 0 8px #DFFF0020' } : undefined}
            >
              {data.builderClass || 'Enter name & stack first...'}
            </span>
          </div>
          <button
            onClick={onRefreshClass}
            className="p-3 rounded-xl border border-hh-card-border bg-[#040a07] hover:border-hh-yellow/40 hover:bg-hh-yellow/5 transition-all group"
            aria-label="Regenerate builder class"
            title="Regenerate builder class"
          >
            <RefreshCw size={14} className="text-hh-muted group-hover:text-hh-yellow transition-colors group-hover:rotate-180 duration-500" />
          </button>
        </div>
      </div>
    </div>
  );
}
