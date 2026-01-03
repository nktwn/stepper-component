import React, { useMemo, useState, useCallback } from 'react';
import { StepperContext } from './StepperContext';

function isStepElement(el) {
    return (
        React.isValidElement(el) &&
        (el.type?.displayName === 'Step' || el.type?.name === 'Step')
    );
}

function getStepsFromChildren(children) {
    return React.Children.toArray(children).filter(isStepElement);
}

function findSlotChild(children, slotDisplayName) {
    const arr = React.Children.toArray(children);
    return arr.find(
        (child) => React.isValidElement(child) && child.type?.displayName === slotDisplayName
    );
}

export function Stepper({
                            children,
                            initialStep = 0,
                            onStepChange,
                            onComplete,
                            onValidationFail,
                        }) {
    const [currentStep, setCurrentStep] = useState(initialStep);
    const [completedSteps, setCompletedSteps] = useState(new Set());
    const [stepData, setStepData] = useState({});
    const [validationAttempt, setValidationAttempt] = useState(0);

    const headerSlot = useMemo(() => findSlotChild(children, 'StepperHeader'), [children]);
    const contentSlot = useMemo(() => findSlotChild(children, 'StepperContent'), [children]);

    const headerSteps = useMemo(
        () => (headerSlot ? getStepsFromChildren(headerSlot.props.children) : []),
        [headerSlot]
    );
    const contentSteps = useMemo(
        () => (contentSlot ? getStepsFromChildren(contentSlot.props.children) : []),
        [contentSlot]
    );

    const totalSteps = headerSteps.length || contentSteps.length;

    const validators = useMemo(() => {
        const base = new Array(totalSteps).fill(null);
        contentSteps.forEach((stepEl, idx) => {
            if (idx < totalSteps) base[idx] = stepEl.props.validate || null;
        });
        return base;
    }, [contentSteps, totalSteps]);

    const goToStep = useCallback(
        (stepIndex) => {
            if (stepIndex >= 0 && stepIndex < totalSteps) {
                setCurrentStep(stepIndex);
                onStepChange?.(stepIndex);
            }
        },
        [totalSteps, onStepChange]
    );

    const updateStepData = useCallback((stepIndex, data) => {
        setStepData((prev) => ({ ...prev, [stepIndex]: data }));
    }, []);

    const isStepCompleted = useCallback((stepIndex) => completedSteps.has(stepIndex), [completedSteps]);
    const isStepActive = useCallback((stepIndex) => stepIndex === currentStep, [currentStep]);

    const canGoToStep = useCallback(
        (stepIndex) => stepIndex <= currentStep || completedSteps.has(stepIndex),
        [currentStep, completedSteps]
    );

    const nextStep = useCallback(async () => {
        const validate = validators[currentStep];

        if (typeof validate === 'function') {
            try {
                const res = await validate(stepData[currentStep], stepData);

                if (res === false) {
                    setValidationAttempt((x) => x + 1);
                    onValidationFail?.(currentStep, false);
                    return;
                }
            } catch (err) {
                setValidationAttempt((x) => x + 1);
                onValidationFail?.(currentStep, err);
                return;
            }
        }

        setCompletedSteps((prev) => new Set([...prev, currentStep]));

        if (currentStep < totalSteps - 1) {
            goToStep(currentStep + 1);
        } else {
            onComplete?.(stepData);
        }
    }, [validators, currentStep, totalSteps, goToStep, onComplete, stepData, onValidationFail]);

    const prevStep = useCallback(() => {
        if (currentStep > 0) goToStep(currentStep - 1);
    }, [currentStep, goToStep]);

    const contextValue = useMemo(
        () => ({
            currentStep,
            totalSteps,
            completedSteps,
            stepData,
            validationAttempt,
            goToStep,
            nextStep,
            prevStep,
            isStepCompleted,
            isStepActive,
            updateStepData,
            canGoToStep,
        }),
        [
            currentStep,
            totalSteps,
            completedSteps,
            stepData,
            validationAttempt,
            goToStep,
            nextStep,
            prevStep,
            isStepCompleted,
            isStepActive,
            updateStepData,
            canGoToStep,
        ]
    );

    return (
        <StepperContext.Provider value={contextValue}>
            <div className="w-full max-w-4xl mx-auto" role="region" aria-label="Multi-step form">
                {children}
            </div>
        </StepperContext.Provider>
    );
}
