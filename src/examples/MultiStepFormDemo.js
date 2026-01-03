import React, { useMemo, useState } from 'react';
import { useStepperContext } from '../components/Stepper/StepperContext';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validatePersonal(data) {
    const errors = {};

    if (!data.firstName?.trim()) errors.firstName = 'First name is required';
    if (!data.lastName?.trim()) errors.lastName = 'Last name is required';

    if (!data.email?.trim()) {
        errors.email = 'Email is required';
    } else if (!emailRegex.test(data.email.trim())) {
        errors.email = 'Email format is invalid';
    }

    return errors;
}

function validateAddress(data) {
    const errors = {};
    if (!data.street?.trim()) errors.street = 'Street is required';
    if (!data.city?.trim()) errors.city = 'City is required';
    if (!data.zipCode?.trim()) errors.zipCode = 'ZIP is required';
    return errors;
}

export function PersonalInfoStep() {
    const { updateStepData, stepData, validationAttempt } = useStepperContext();

    const [formData, setFormData] = useState(
        stepData[0] || { firstName: '', lastName: '', email: '' }
    );
    const [touched, setTouched] = useState({});

    const errors = useMemo(() => validatePersonal(formData), [formData]);

    const handleChange = (field, value) => {
        const newData = { ...formData, [field]: value };
        setFormData(newData);
        updateStepData(0, newData);
    };

    const markTouched = (field) => setTouched((p) => ({ ...p, [field]: true }));

    const showError = (field) => (touched[field] || validationAttempt > 0) && errors[field];

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Personal Information</h2>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="firstName">
                    First Name
                </label>
                <input
                    id="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => handleChange('firstName', e.target.value)}
                    onBlur={() => markTouched('firstName')}
                    aria-invalid={!!showError('firstName')}
                    aria-describedby={showError('firstName') ? 'firstName-error' : undefined}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent
            ${showError('firstName') ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="John"
                />
                {showError('firstName') && (
                    <p id="firstName-error" role="alert" className="mt-2 text-sm text-red-600">
                        {errors.firstName}
                    </p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="lastName">
                    Last Name
                </label>
                <input
                    id="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleChange('lastName', e.target.value)}
                    onBlur={() => markTouched('lastName')}
                    aria-invalid={!!showError('lastName')}
                    aria-describedby={showError('lastName') ? 'lastName-error' : undefined}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent
            ${showError('lastName') ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Doe"
                />
                {showError('lastName') && (
                    <p id="lastName-error" role="alert" className="mt-2 text-sm text-red-600">
                        {errors.lastName}
                    </p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="email">
                    Email
                </label>
                <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    onBlur={() => markTouched('email')}
                    aria-invalid={!!showError('email')}
                    aria-describedby={showError('email') ? 'email-error' : 'email-help'}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent
            ${showError('email') ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="john.doe@example.com"
                />

                {!showError('email') && (
                    <p id="email-help" className="mt-2 text-sm text-gray-500">
                        Example: john.doe@example.com
                    </p>
                )}

                {showError('email') && (
                    <p id="email-error" role="alert" className="mt-2 text-sm text-red-600">
                        {errors.email}
                    </p>
                )}
            </div>
        </div>
    );
}

export function AddressStep() {
    const { updateStepData, stepData, validationAttempt } = useStepperContext();

    const [formData, setFormData] = useState(
        stepData[1] || { street: '', city: '', zipCode: '' }
    );
    const [touched, setTouched] = useState({});

    const errors = useMemo(() => validateAddress(formData), [formData]);

    const handleChange = (field, value) => {
        const newData = { ...formData, [field]: value };
        setFormData(newData);
        updateStepData(1, newData);
    };

    const markTouched = (field) => setTouched((p) => ({ ...p, [field]: true }));
    const showError = (field) => (touched[field] || validationAttempt > 0) && errors[field];

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Address Details</h2>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="street">
                    Street Address
                </label>
                <input
                    id="street"
                    type="text"
                    value={formData.street}
                    onChange={(e) => handleChange('street', e.target.value)}
                    onBlur={() => markTouched('street')}
                    aria-invalid={!!showError('street')}
                    aria-describedby={showError('street') ? 'street-error' : undefined}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent
            ${showError('street') ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="123 Main St"
                />
                {showError('street') && (
                    <p id="street-error" role="alert" className="mt-2 text-sm text-red-600">
                        {errors.street}
                    </p>
                )}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="city">
                        City
                    </label>
                    <input
                        id="city"
                        type="text"
                        value={formData.city}
                        onChange={(e) => handleChange('city', e.target.value)}
                        onBlur={() => markTouched('city')}
                        aria-invalid={!!showError('city')}
                        aria-describedby={showError('city') ? 'city-error' : undefined}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent
              ${showError('city') ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="New York"
                    />
                    {showError('city') && (
                        <p id="city-error" role="alert" className="mt-2 text-sm text-red-600">
                            {errors.city}
                        </p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="zipCode">
                        ZIP Code
                    </label>
                    <input
                        id="zipCode"
                        type="text"
                        value={formData.zipCode}
                        onChange={(e) => handleChange('zipCode', e.target.value)}
                        onBlur={() => markTouched('zipCode')}
                        aria-invalid={!!showError('zipCode')}
                        aria-describedby={showError('zipCode') ? 'zip-error' : undefined}
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent
              ${showError('zipCode') ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="10001"
                    />
                    {showError('zipCode') && (
                        <p id="zip-error" role="alert" className="mt-2 text-sm text-red-600">
                            {errors.zipCode}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

export function ConfirmationStep() {
    const { stepData } = useStepperContext();

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Confirmation</h2>

            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                <div>
                    <h3 className="font-semibold text-gray-700 mb-2">Personal Information</h3>
                    <p className="text-gray-600">
                        Name: {stepData[0]?.firstName} {stepData[0]?.lastName}
                    </p>
                    <p className="text-gray-600">Email: {stepData[0]?.email}</p>
                </div>

                <div className="border-t pt-4">
                    <h3 className="font-semibold text-gray-700 mb-2">Address</h3>
                    <p className="text-gray-600">Street: {stepData[1]?.street}</p>
                    <p className="text-gray-600">City: {stepData[1]?.city}</p>
                    <p className="text-gray-600">ZIP: {stepData[1]?.zipCode}</p>
                </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800 text-center">
                    Please review your information before submitting.
                </p>
            </div>
        </div>
    );
}
