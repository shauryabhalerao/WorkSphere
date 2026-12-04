import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import FormInput from './FormInput';
import StatusBanner from './StatusBanner';
import { validateRegisterForm } from '../utils/validation';

const INITIAL_FORM_STATE = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
};

/**
 * Register page component for the WorkSphere Employee Portal.
 * Validates employee onboarding details on the frontend and displays a
 * simulated success message without storing sensitive information.
 */
function Register() {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  /**
   * Updates controlled input state and clears field-level errors as the user types.
   */
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }

    if (successMessage) {
      setSuccessMessage('');
    }
  }

  /**
   * Validates all registration inputs and simulates account submission.
   */
  function handleSubmit(event) {
    event.preventDefault();
    setSuccessMessage('');

    const validationErrors = validateRegisterForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const submittedName = formData.fullName.trim();
    const submittedEmail = formData.email.trim();

    setErrors({});
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      // Clear sensitive password inputs after simulated frontend-only validation
      setFormData((prev) => ({
        ...prev,
        password: '',
        confirmPassword: '',
      }));
      setSuccessMessage(
        `Registration validated for ${submittedName} (${submittedEmail}). This is a frontend-only preview—no account was created and no sensitive information was stored.`
      );
    }, 800);
  }

  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Set up your WorkSphere employee profile to get started with your team."
      footer={
        <p className="auth-switch">
          Already have a WorkSphere account?{' '}
          <Link to="/login" className="auth-link">
            Sign in here
          </Link>
        </p>
      }
    >
      {successMessage && (
        <StatusBanner
          variant="success"
          title="Registration Validated"
          message={successMessage}
        />
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <FormInput
          id="register-full-name"
          name="fullName"
          label="Full Name"
          type="text"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Jordan Taylor"
          autoComplete="name"
          error={errors.fullName}
          disabled={isLoading}
        />

        <div className="form-row-grid">
          <FormInput
            id="register-email"
            name="email"
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="jordan.taylor@worksphere.com"
            autoComplete="email"
            error={errors.email}
            disabled={isLoading}
          />

          <FormInput
            id="register-phone"
            name="phone"
            label="Phone Number"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+1 (555) 234-5678"
            autoComplete="tel"
            error={errors.phone}
            disabled={isLoading}
          />
        </div>

        <FormInput
          id="register-password"
          name="password"
          label="Password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Create a strong password"
          autoComplete="new-password"
          hint="Must be at least 8 characters long."
          error={errors.password}
          disabled={isLoading}
          isPassword
        />

        <FormInput
          id="register-confirm-password"
          name="confirmPassword"
          label="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          error={errors.confirmPassword}
          disabled={isLoading}
          isPassword
        />

        <button type="submit" className="submit-button" disabled={isLoading}>
          {isLoading && <span className="spinner" aria-hidden="true" />}
          <span>{isLoading ? 'Validating registration...' : 'Register Account'}</span>
        </button>
      </form>
    </AuthLayout>
  );
}

export default Register;
