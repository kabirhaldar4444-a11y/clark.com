import React from 'react';

export default function EmploymentVerification() {
  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '65vh' }}>
      {/* Light Blue Page Banner matching Clark UI */}
      <section style={{
        backgroundColor: '#DCEAFE',
        padding: '64px 0 60px 0',
        textAlign: 'center',
        borderBottom: '1px solid rgba(0, 32, 91, 0.08)'
      }}>
        <div className="container">
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: 700,
            color: '#0B1736',
            margin: 0,
            fontFamily: 'var(--font-heading)',
            letterSpacing: '-0.02em'
          }}>
            Employment Verification
          </h1>
        </div>
      </section>

      {/* Main Content Area */}
      <section style={{ padding: '72px 0 120px 0', backgroundColor: '#FFFFFF' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div style={{
            color: '#1E293B',
            fontSize: '1.05rem',
            lineHeight: '1.85',
            fontFamily: 'var(--font-body)'
          }}>
            <p style={{ marginBottom: '24px' }}>
              Clark Construction Group uses The Work Number to provide employment and income verification for employees.
            </p>

            <p style={{ margin: 0, marginBottom: '24px' }}>
              For verification, visit The Work Number or call{' '}
              <a href="tel:+912241504352" style={{ color: '#0060B6', fontWeight: 600, textDecoration: 'none' }}>
                +91-2241504352
              </a>{' '}
              or{' '}
              <a href="tel:+912241504354" style={{ color: '#0060B6', fontWeight: 600, textDecoration: 'none' }}>
                +91-2241504354
              </a>.
            </p>

            <p style={{ margin: 0, fontSize: '0.98rem', color: '#475569' }}>
              For direct enterprise verification requests, new joiner credentials, or corporate HR inquiries, please contact our Onboarding & HR desk at{' '}
              <a href="mailto:onboarding@clarkindia.com" style={{ color: '#0060B6', fontWeight: 600, textDecoration: 'none' }}>
                onboarding@clarkindia.com
              </a>{' '}
              or{' '}
              <a href="mailto:hrd@clarkindia.com" style={{ color: '#0060B6', fontWeight: 600, textDecoration: 'none' }}>
                hrd@clarkindia.com
              </a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
