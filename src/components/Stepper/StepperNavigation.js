import React from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useStepperContext } from './StepperContext';

export function StepperNavigation({
                                      nextLabel = 'Next',
                                      prevLabel = 'Previous',
                                      finishLabel = 'Finish'
                                  }) {
    const { currentStep, totalSteps, nextStep, prevStep } = useStepperContext();
    const isFirstStep = currentStep === 0;
    const isLastStep = currentStep === totalSteps - 1;

    return (
        <div className="flex justify-between mt-8">
            <button
                onClick={prevStep}
                disabled={isFirstStep}
                className={`
          flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all
          ${isFirstStep
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}
        `}
                aria-label="Go to previous step"
            >
                <ChevronLeft size={20} />
                {prevLabel}
            </button>

            <button
                onClick={nextStep}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all"
                aria-label={isLastStep ? 'Complete form' : 'Go to next step'}
            >
                {isLastStep ? finishLabel : nextLabel}
                {!isLastStep && <ChevronRight size={20} />}
            </button>
        </div>
    );
}

StepperNavigation.displayName = 'StepperNavigation';