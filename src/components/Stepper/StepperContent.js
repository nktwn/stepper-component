import React from 'react';
import { useStepperContext } from './StepperContext';

export function StepperContent({ children }) {
    const { currentStep } = useStepperContext();
    const stepElements = React.Children.toArray(children);

    return (
        <div className="bg-white rounded-lg shadow-lg p-8 min-h-[400px]">
            {stepElements.map((step, index) => {
                const isActive = index === currentStep;

                const content =
                    typeof step?.props?.children === 'function'
                        ? step.props.children({ isActive, stepIndex: index })
                        : step?.props?.children;

                return (
                    <div
                        key={index}
                        role="tabpanel"
                        id={`step-panel-${index}`}
                        aria-labelledby={`step-tab-${index}`}
                        tabIndex={0}
                        hidden={!isActive}
                        className={`transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}
                    >
                        {isActive ? content : null}
                    </div>
                );
            })}
        </div>
    );
}

StepperContent.displayName = 'StepperContent';
