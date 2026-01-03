import React, { useRef, useEffect, useCallback } from 'react';
import { Check } from 'lucide-react';
import { useStepperContext } from './StepperContext';

export function StepperHeader({ children }) {
    const { currentStep, totalSteps, isStepCompleted, isStepActive, goToStep, canGoToStep } =
        useStepperContext();

    const headerRef = useRef(null);

    const getTabs = useCallback(() => {
        if (!headerRef.current) return [];
        return Array.from(headerRef.current.querySelectorAll('[role="tab"]'));
    }, []);

    const focusTab = useCallback(
        (index) => {
            const tabs = getTabs();
            tabs[index]?.focus();
        },
        [getTabs]
    );

    const onKeyDown = useCallback(
        (e) => {
            if (!headerRef.current?.contains(document.activeElement)) return;

            const tabs = getTabs();
            const currentIndex = tabs.indexOf(document.activeElement);
            if (currentIndex < 0) return;

            const last = tabs.length - 1;

            switch (e.key) {
                case 'ArrowRight': {
                    e.preventDefault();
                    const next = currentIndex === last ? 0 : currentIndex + 1;
                    focusTab(next);
                    break;
                }
                case 'ArrowLeft': {
                    e.preventDefault();
                    const prev = currentIndex === 0 ? last : currentIndex - 1;
                    focusTab(prev);
                    break;
                }
                case 'Home':
                    e.preventDefault();
                    focusTab(0);
                    break;
                case 'End':
                    e.preventDefault();
                    focusTab(last);
                    break;
                case 'Enter':
                case ' ': {
                    e.preventDefault();
                    if (canGoToStep(currentIndex)) goToStep(currentIndex);
                    break;
                }
                default:
                    break;
            }
        },
        [getTabs, focusTab, canGoToStep, goToStep]
    );

    useEffect(() => {
        const tabs = getTabs();
        if (headerRef.current?.contains(document.activeElement)) {
            tabs[currentStep]?.focus();
        }
    }, [currentStep, getTabs]);

    const stepElements = React.Children.toArray(children);

    return (
        <div
            ref={headerRef}
            className="mb-8"
            role="tablist"
            aria-label="Form steps"
            aria-orientation="horizontal"
            onKeyDown={onKeyDown}
        >
            <div className="flex items-center justify-between">
                {stepElements.map((step, index) => {
                    const isCompleted = isStepCompleted(index);
                    const isActive = isStepActive(index);
                    const isClickable = canGoToStep(index);

                    return (
                        <React.Fragment key={index}>
                            <button
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                aria-controls={`step-panel-${index}`}
                                id={`step-tab-${index}`}
                                aria-disabled={!isClickable}
                                tabIndex={isActive ? 0 : -1}
                                onClick={() => isClickable && goToStep(index)}
                                className={`
                  flex flex-col items-center relative group
                  ${isClickable ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}
                `}
                            >
                                <div
                                    className={`
                    w-12 h-12 rounded-full flex items-center justify-center
                    border-2 transition-all duration-300 mb-2
                    ${isCompleted
                                        ? 'bg-green-500 border-green-500 text-white'
                                        : isActive
                                            ? 'bg-blue-600 border-blue-600 text-white scale-110'
                                            : 'bg-gray-200 border-gray-300 text-gray-600'}
                    ${isClickable && !isActive ? 'group-hover:border-blue-400' : ''}
                  `}
                                >
                                    {isCompleted ? <Check size={24} /> : <span className="text-lg font-semibold">{index + 1}</span>}
                                </div>

                                <span
                                    className={`
                    text-sm font-medium text-center max-w-[100px]
                    ${isActive ? 'text-blue-600' : 'text-gray-600'}
                  `}
                                >
                  {step?.props?.title || `Step ${index + 1}`}
                </span>
                            </button>

                            {index < totalSteps - 1 && (
                                <div className="flex-1 h-0.5 bg-gray-300 mx-4 relative top-[-20px]" aria-hidden="true">
                                    <div
                                        className="h-full bg-green-500 transition-all duration-500"
                                        style={{ width: isStepCompleted(index) ? '100%' : '0%' }}
                                    />
                                </div>
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
}

StepperHeader.displayName = 'StepperHeader';
