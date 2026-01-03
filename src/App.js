// src/App.js
import React, { useState } from 'react';
import { Check } from 'lucide-react';
import Stepper from './components/Stepper';
import { PersonalInfoStep, AddressStep, ConfirmationStep } from './examples/MultiStepFormDemo';

function App() {
  const [submitted, setSubmitted] = useState(false);

  const handleComplete = (data) => {
    console.log('Form completed with data:', data);
    setSubmitted(true);
  };

  const handleReset = () => setSubmitted(false);

  if (submitted) {
    return (
        <div className="app-shell">
          <div className="success-card">
            <div className="success-icon" aria-hidden="true">
              <Check size={40} />
            </div>

            <h1 className="success-title">Form Submitted Successfully!</h1>
            <p className="success-text">Thank you for completing the multi-step form.</p>

            <button className="success-btn" onClick={handleReset}>
              Fill Another Form
            </button>
          </div>
        </div>
    );
  }

  return (
      <div className="app-shell">
        <header className="app-header">
          <h1 className="app-title">Multi-Step Form Demo</h1>
          <p className="app-subtitle">Compound Components + Render Props + Full Accessibility</p>
        </header>

        <main>
          <Stepper
              initialStep={0}
              onStepChange={(step) => console.log('Step changed to:', step)}
              onComplete={handleComplete}
              onValidationFail={() => {
                console.warn('Validation failed. Check the highlighted fields.');
              }}
          >
            <Stepper.Header>
              <Stepper.Step title="Personal Info" />
              <Stepper.Step title="Address" />
              <Stepper.Step title="Confirmation" />
            </Stepper.Header>

            <Stepper.Content>
              <Stepper.Step
                  title="Personal Info"
                  validate={(data) => {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!data?.firstName?.trim()) return false;
                    if (!data?.lastName?.trim()) return false;
                    if (!data?.email?.trim()) return false;
                    if (!emailRegex.test(data.email.trim())) return false;
                    return true;
                  }}
              >
                <PersonalInfoStep />
              </Stepper.Step>

              <Stepper.Step
                  title="Address"
                  validate={(data) => {
                    if (!data?.street?.trim()) return false;
                    if (!data?.city?.trim()) return false;
                    if (!data?.zipCode?.trim()) return false;
                    return true;
                  }}
              >
                <AddressStep />
              </Stepper.Step>

              <Stepper.Step title="Confirmation">
                <ConfirmationStep />
              </Stepper.Step>
            </Stepper.Content>

            <Stepper.Navigation nextLabel="Continue" prevLabel="Back" finishLabel="Submit Form" />
          </Stepper>

          <div className="keyboard-hint">
            <p>✨ Keyboard Navigation: Use ← → arrows to move between step headers</p>
            <p>Press Enter/Space to activate a focused step. Home/End jumps to first/last.</p>
          </div>
        </main>
      </div>
  );
}

export default App;
