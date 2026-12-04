import React from 'react';

/**
 * StatusBanner renders accessible informational or success feedback banners.
 * @param {{ variant?: 'success' | 'info', title: string, message: string }} props
 */
function StatusBanner({ variant = 'info', title, message }) {
  if (!message) {
    return null;
  }

  return (
    <div className={`status-banner status-banner--${variant}`} role="status" aria-live="polite">
      <div className="status-banner__content">
        <strong className="status-banner__title">{title}</strong>
        <p className="status-banner__message">{message}</p>
      </div>
    </div>
  );
}

export default StatusBanner;
