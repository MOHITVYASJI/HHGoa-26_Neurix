import { motion } from 'framer-motion';
import { WORKFLOW_STEPS } from '../../lib/constants';

interface WorkflowPanelProps {
  activeStep: number;
}

export default function WorkflowPanel({ activeStep }: WorkflowPanelProps) {
  return (
    <div className="space-y-1">
      <h3 className="text-[9px] font-mono tracking-[0.2em] text-hh-muted uppercase mb-5 flex items-center gap-2">
        <span className="w-3 h-px bg-hh-card-border-bright" />
        THE FLOW
      </h3>
      <div className="space-y-0">
        {WORKFLOW_STEPS.map((step, i) => {
          const isActive = i === activeStep;
          const isCompleted = i < activeStep;

          return (
            <div key={step.number} className="flex items-start gap-3">
              {/* Vertical line + circle */}
              <div className="flex flex-col items-center">
                <motion.div
                  animate={{
                    backgroundColor: isActive ? '#DFFF00' : isCompleted ? '#00e87b' : '#0B1F17',
                    boxShadow: isActive ? '0 0 15px #DFFF0050' : isCompleted ? '0 0 8px #00e87b30' : 'none',
                    borderColor: isActive ? '#DFFF00' : isCompleted ? '#00e87b' : '#14382A',
                  }}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-mono font-bold shrink-0 border-2"
                  style={{
                    color: isActive || isCompleted ? '#020806' : '#5a7a6a',
                  }}
                >
                  {isCompleted ? '✓' : step.number}
                </motion.div>
                {i < WORKFLOW_STEPS.length - 1 && (
                  <div
                    className="w-px h-9 transition-colors duration-500"
                    style={{
                      background: isCompleted
                        ? 'linear-gradient(180deg, #00e87b40, #00e87b10)'
                        : 'linear-gradient(180deg, #14382A, #14382A50)',
                    }}
                  />
                )}
              </div>

              {/* Text */}
              <div className="pt-1 pb-2">
                <div
                  className={`text-sm font-display tracking-[0.1em] transition-colors duration-300 ${
                    isActive ? 'text-hh-yellow' : isCompleted ? 'text-hh-green' : 'text-[#F7F7F0]'
                  }`}
                  style={isActive ? { textShadow: '0 0 10px #DFFF0030' } : undefined}
                >
                  {step.title}
                </div>
                <div className="text-[10px] text-hh-muted font-body leading-relaxed">{step.description}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
