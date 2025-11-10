import React from 'react';
import { WorkflowStatus, WorkflowStep } from '../types';

interface StatusDisplayProps {
  status: WorkflowStatus;
}

const steps = [
  WorkflowStep.Downloading,
  WorkflowStep.Rewriting,
  WorkflowStep.Thumbnails,
  WorkflowStep.Voiceover,
  WorkflowStep.Packaging,
];

const stepLabels: Record<WorkflowStep, string> = {
  [WorkflowStep.Idle]: 'Idle',
  [WorkflowStep.Downloading]: 'Download',
  [WorkflowStep.Rewriting]: 'Rewrite Script',
  [WorkflowStep.Thumbnails]: 'Generate Images',
  [WorkflowStep.Voiceover]: 'Create Voiceover',
  [WorkflowStep.Packaging]: 'Package Files',
  [WorkflowStep.Done]: 'Complete',
};


export const StatusDisplay: React.FC<StatusDisplayProps> = ({ status }) => {
  const currentStepIndex = steps.indexOf(status.step);
  const progressPercentage = currentStepIndex >= 0 ? ((currentStepIndex + 1) / steps.length) * 100 : 0;


  return (
    <div className="mt-8 text-center animate-fade-in">
      {/* Progress Bar */}
      <div className="mb-4">
        <div className="w-full bg-brand-primary/20 rounded-full h-2.5 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-brand-primary to-brand-secondary h-2.5 rounded-full transition-all duration-500 ease-out" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
      
      <p className="text-lg font-semibold text-brand-text mb-6">{status.message}</p>
      
      {/* Step Indicators */}
      <div className="flex justify-between max-w-md mx-auto">
        {steps.map((step, index) => {
          const isCompleted = currentStepIndex > index;
          const isCurrent = currentStepIndex === index;
          
          return (
            <div key={step} className="flex flex-col items-center flex-1 text-center px-1">
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isCompleted
                    ? 'bg-brand-primary'
                    : isCurrent
                    ? 'bg-brand-secondary ring-2 ring-brand-secondary/50 animate-pulse'
                    : 'bg-brand-subtle/30'
                }`}
              >
                 {isCompleted && (
                    <svg className="w-3.5 h-3.5 text-brand-bg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                 )}
              </div>
              <span className={`mt-2 text-xs transition-colors duration-300 ${isCurrent || isCompleted ? 'text-brand-text font-semibold' : 'text-brand-subtle'}`}>
                {stepLabels[step]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
