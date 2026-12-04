import React, { useId } from 'react';

/**
 * BrandLogo displays the WorkSphere geometric emblem and company wordmark.
 * @param {{ compact?: boolean }} props
 */
function BrandLogo({ compact = false }) {
  // Generate a unique gradient ID per instance so hidden/mobile logos never collide
  const gradientId = useId();

  return (
    <div className={`brand-logo ${compact ? 'brand-logo--compact' : ''}`}>
      <span className="brand-logo__mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={gradientId} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <rect width="40" height="40" rx="11" fill={`url(#${gradientId})`} />
          <circle cx="20" cy="20" r="11.5" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.5" />
          <path
            d="M11.5 14.5L15.75 26L20 17.5L24.25 26L28.5 14.5"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="brand-logo__text">
        <span className="brand-logo__name">WorkSphere</span>
        {!compact && <span className="brand-logo__tag">Employee Portal</span>}
      </span>
    </div>
  );
}

export default BrandLogo;
