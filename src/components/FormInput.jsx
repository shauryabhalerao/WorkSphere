import React, { useState } from 'react';

/**
 * Eye icon shown when password is hidden (click to reveal).
 */
function EyeOpenIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 12s3.75-6.75 9.75-6.75S21.75 12 21.75 12s-3.75 6.75-9.75 6.75S2.25 12 2.25 12z"
      />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

/**
 * Slashed eye icon shown when password is visible (click to hide).
 */
function EyeClosedIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 3l18 18M10.58 10.58a3 3 0 004.24 4.24M9.88 5.09A9.77 9.77 0 0112 4.88c6 0 9.75 7.12 9.75 7.12a17.6 17.6 0 01-3.36 4.46M6.61 6.61A17.4 17.4 0 002.25 12s3.75 7.12 9.75 7.12a9.86 9.86 0 004.61-1.13"
      />
    </svg>
  );
}

/**
 * Reusable accessible form input component supporting standard text/email/tel fields
 * as well as password fields with a built-in Show/Hide password toggle.
 */
function FormInput({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  autoComplete,
  error = '',
  hint = '',
  disabled = false,
  required = true,
  isPassword = false,
}) {
  // Local state controls whether password characters are visible for this field
  const [showPassword, setShowPassword] = useState(false);

  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  // Link aria-describedby to any rendered hint or error text for screen readers
  const describedBy = [hint ? hintId : '', error ? errorId : ''].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`form-field ${error ? 'form-field--error' : ''}`}>
      <label className="form-label" htmlFor={id}>
        <span>{label}</span>
        {required && (
          <span className="form-required" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="input-wrapper">
        <input
          id={id}
          name={name}
          type={inputType}
          className={`form-input ${isPassword ? 'form-input--password' : ''}`}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
        />

        {isPassword && (
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={disabled}
            aria-label={showPassword ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
            aria-pressed={showPassword}
          >
            {showPassword ? <EyeClosedIcon /> : <EyeOpenIcon />}
            <span>{showPassword ? 'Hide' : 'Show'}</span>
          </button>
        )}
      </div>

      {hint && !error && (
        <p id={hintId} className="form-hint">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} className="form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormInput;
