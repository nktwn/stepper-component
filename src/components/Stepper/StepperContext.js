import { createContext, useContext } from 'react';

export const StepperContext = createContext(null);

export function useStepperContext() {
    const context = useContext(StepperContext);
    if (!context) {
        throw new Error('Stepper compound components must be used within <Stepper>');
    }
    return context;
}