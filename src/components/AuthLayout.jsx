import React from 'react';
import BrandLogo from './BrandLogo';

const PORTAL_HIGHLIGHTS = [
  {
    title: 'Unified Employee Directory',
    description: 'Access team profiles, reporting lines, and department contacts in one place.',
  },
  {
    title: 'Time Off & Attendance',
    description: 'Submit leave requests, track approvals, and review holiday calendars effortlessly.',
  },
  {
    title: 'HR Self-Service Hub',
    description: 'View payroll summaries, company policies, and onboarding checklists anytime.',
  },
];

/**
 * AuthLayout provides a responsive two-column corporate layout on desktop
 * and a clean single-column layout on tablet and mobile viewports.
 */
function AuthLayout({ title, subtitle, footer, children }) {
  return (
    <div className="auth-page">
      <div className="auth-bg-accent auth-bg-accent--blue" aria-hidden="true" />
      <div className="auth-bg-accent auth-bg-accent--purple" aria-hidden="true" />

      <main className="auth-shell">
        <aside className="auth-brand-panel" aria-label="WorkSphere workspace overview">
          <div className="auth-brand-panel__top">
            <BrandLogo />
            <span className="portal-badge">HR &amp; Workforce Platform</span>
            <h2 className="brand-panel__headline">
              Everything your team needs to work smarter together.
            </h2>
            <p className="brand-panel__copy">
              WorkSphere connects employees, managers, and HR operations in a secure, modern
              digital workspace.
            </p>
          </div>

          <ul className="brand-highlights">
            {PORTAL_HIGHLIGHTS.map((item) => (
              <li key={item.title} className="brand-highlight-item">
                <span className="brand-highlight-item__dot" aria-hidden="true" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="brand-panel__note">
            Need help signing in? Contact IT &amp; People Operations at{' '}
            <span>support@worksphere.example</span>
          </p>
        </aside>

        <section className="auth-card" aria-labelledby="auth-heading">
          <div className="auth-card__mobile-brand">
            <BrandLogo />
          </div>

          <header className="auth-card__header">
            <h1 id="auth-heading" className="auth-card__title">
              {title}
            </h1>
            <p className="auth-card__subtitle">{subtitle}</p>
          </header>

          {children}

          {footer && <footer className="auth-card__footer">{footer}</footer>}
        </section>
      </main>
    </div>
  );
}

export default AuthLayout;
