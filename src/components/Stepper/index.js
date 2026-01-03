import { Stepper as StepperRoot } from './Stepper';
import { Step } from './Step';
import { StepperHeader } from './StepperHeader';
import { StepperContent } from './StepperContent';
import { StepperNavigation } from './StepperNavigation';

const Stepper = Object.assign(StepperRoot, {
    Step,
    Header: StepperHeader,
    Content: StepperContent,
    Navigation: StepperNavigation
});

export default Stepper;
export { Step, StepperHeader, StepperContent, StepperNavigation };