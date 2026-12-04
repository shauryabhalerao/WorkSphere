import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import FormInput from './FormInput';
import StatusBanner from './StatusBanner';
import { validateLoginForm } from '../utils/validation';

/**
 * Login page component for the WorkSphere Employee Portal.
 * Provides frontend-only validation, simulated loading state,
 * password visibility toggle, Remember Me checkbox, and Forgot Password info.
 */
function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  /**
   * Updates controlled field state and clears any active error for that field.
   */
  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }

    if (statusMessage) {
      setStatusMessage(null);
    }
  }

  /**
   * Displays a frontend-only informational message for Forgot Password.
   */
  function handleForgotPassword() {
    setStatusMessage({
      variant: 'info',
      title: 'Password Assistance',
      message:
        'Password recovery is not connected to a backend in this frontend demo. Please contact your WorkSphere HR or IT administrator to reset your credentials.',
    });
  }

  /**
   * Validates the login form and simulates a short async submission.
   */
  function handleSubmit(event) {
    event.preventDefault();
    setStatusMessage(null);

    const validationErrors = validateLoginForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setStatusMessage({
        variant: 'success',
        title: 'Demo Login Successful',
        message: `Welcome back, ${formData.email.trim()}! Frontend validation passed.${
          formData.rememberMe ? ' ("Remember me" preference noted for this preview.)' : ''
        } No real authentication or session was created.`,
      });
    }, 800);
  }

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in with your WorkSphere employee credentials to access your portal."
      footer={
        <p className="auth-switch">
          New to WorkSphere?{' '}
          <Link to="/register" className="auth-link">
            Create an employee account
          </Link>
        </p>
      }
    >
      {statusMessage && (
        <StatusBanner
          variant={statusMessage.variant}
          title={statusMessage.title}
          message={statusMessage.message}
        />
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <FormInput
          id="login-email"
          name="email"
          label="Email Address"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@worksphere.com"
          autoComplete="email"
          error={errors.email}
          disabled={isLoading}
        />

        <FormInput
          id="login-password"
          name="password"
          label="Password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          autoComplete="current-password"
          error={errors.password}
          disabled={isLoading}
          isPassword
        />

        <div className="form-options">
          <label className="checkbox-label" htmlFor="remember-me">
            <input
              id="remember-me"
              name="rememberMe"
              type="checkbox"
              className="checkbox-input"
              checked={formData.rememberMe}
              onChange={handleChange}
              disabled={isLoading}
            />
            <span>Remember me</span>
          </label>

          <button
            type="button"
            className="text-button"
            onClick={handleForgotPassword}
            disabled={isLoading}
          >
            Forgot Password?
          </button>
        </div>

        <button type="submit" className="submit-button" disabled={isLoading}>
          {isLoading && <span className="spinner" aria-hidden="true" />}
          <span>{isLoading ? 'Signing in...' : 'Login to WorkSphere'}</span>
        </button>
      </form>
    </AuthLayout>
  );
}

export default Login;
