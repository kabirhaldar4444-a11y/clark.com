import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import MohuaBuildingImg from '../../assets/mohua-building.jpg';
import './FirstVisitModals.css';

const INDIA_PARTNERSHIPS_URL = 'https://www.clark-asia.com/about/india-partnerships';

export default function FirstVisitModals() {
  const [step, setStep] = useState('fraud'); // 'fraud' | 'india' | null

  useEffect(() => {
    if (!step) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleDismissAll();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [step]);

  const handleUnderstand = () => {
    setStep('india');
  };

  const handleDismissAll = () => {
    setStep(null);
  };

  const handleVisit = () => {
    window.open(INDIA_PARTNERSHIPS_URL, '_blank', 'noopener,noreferrer');
    setStep(null);
  };

  if (!step) return null;

  return (
    <div
      className="fvm-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby={step === 'fraud' ? 'fvm-fraud-heading' : 'fvm-india-heading'}
    >
      {step === 'fraud' && (
        <div className="fvm-fraud-card" onClick={(e) => e.stopPropagation()}>
          <div className="fvm-fraud-top">
            <span className="fvm-fraud-eyebrow">RECRUITMENT FRAUD ALERT</span>
            <button
              type="button"
              className="fvm-fraud-close"
              onClick={handleDismissAll}
              aria-label="Close recruitment fraud alert"
            >
              <X size={16} strokeWidth={2.25} />
            </button>
          </div>

          <div className="fvm-fraud-title-row">
            <span className="fvm-dot-red" aria-hidden="true" />
            <h2 id="fvm-fraud-heading" className="fvm-fraud-title">
              Beware of Fake Job Offers
            </h2>
          </div>

          <ul className="fvm-fraud-list">
            <li>
              <span className="fvm-dot-red" aria-hidden="true" />
              <span>
                <strong>Official Recruitment Policy:</strong> Clark Construction does{' '}
                <strong>not</strong> authorize any third party, staffing agency, or external
                individual to offer jobs, arrange paid interviews, or demand money, processing
                charges, or security deposits in exchange for employment.
              </span>
            </li>
            <li>
              <span className="fvm-dot-red" aria-hidden="true" />
              <span>
                <strong>Stay Vigilant:</strong> Beware of fraudulent recruitment activities,
                unsolicited messages, and unofficial email domains claiming to represent our hiring
                team.
              </span>
            </li>
          </ul>

          <button type="button" className="fvm-fraud-btn" onClick={handleUnderstand}>
            I Understand &amp; Continue
          </button>
        </div>
      )}

      {step === 'india' && (
        <div className="fvm-india-card" onClick={(e) => e.stopPropagation()}>
          <div className="fvm-india-header">
            <div>
              <span className="fvm-india-eyebrow">INDIA &amp; ASIA OPERATIONS</span>
              <h2 id="fvm-india-heading" className="fvm-india-title">
                MoHUA Partnership
              </h2>
            </div>
            <button
              type="button"
              className="fvm-india-close"
              onClick={handleDismissAll}
              aria-label="Close MoHUA partnership notice"
            >
              <X size={16} strokeWidth={2.25} />
            </button>
          </div>

          <div className="fvm-india-body">
            <div className="fvm-india-panel">
              {/* Section: AMRUT 2.0 & MoHUA Partnership */}
              <div className="fvm-india-section">
                <div className="fvm-india-photo-card">
                  <img
                    src={MohuaBuildingImg}
                    alt="Ministry of Housing and Urban Affairs Building"
                  />
                  <div className="fvm-india-photo-caption">
                    Ministry of Housing and Urban Affairs Building
                  </div>
                </div>

                <div>
                  <div className="fvm-india-sec-heading">
                    <span className="fvm-dot-green" aria-hidden="true" />
                    <h3>MoHUA Partnership</h3>
                    <span className="fvm-india-badge">
                      AMRUT 2.0 — Water Supply &amp; Wastewater Management
                    </span>
                  </div>

                  <p className="fvm-india-intro">
                    For verified details regarding our formal partnership with the Ministry of
                    Housing and Urban Affairs (MoHUA), Government of India, please review the
                    official Memorandum of Understanding (MoU) and Document Center records by
                    clicking the Visit button below, which opens the dedicated India Partnerships
                    page directly in a new browser tab.
                  </p>

                  <ul className="fvm-india-bullets">
                    <li>
                      <span className="fvm-dot-green" aria-hidden="true" />
                      <span>
                        <strong>Institutional Capability-Building Framework:</strong> This
                        partnership establishes a structured framework between Clark Construction and
                        MoHUA centered on capability building, modern construction technology
                        integration, and resilient urban development programs across India—uniting
                        international engineering best practices, digital project delivery
                        methodologies, lifecycle asset planning, and technical knowledge transfer
                        tailored to national urban missions.
                      </span>
                    </li>
                    <li>
                      <span className="fvm-dot-green" aria-hidden="true" />
                      <span>
                        <strong>AMRUT 2.0 Water-Security Alignment:</strong> A core focus of India’s
                        urban transformation agenda is AMRUT 2.0 (Atal Mission for Rejuvenation and
                        Urban Transformation) under MoHUA, dedicated to modernizing water supply
                        networks, expanding wastewater treatment and reuse plants, strengthening
                        circular water management, and making cities water secure through digital
                        twin and BIM-enabled planning, industrialized modular techniques, and
                        rigorous safety governance.
                      </span>
                    </li>
                    <li>
                      <span className="fvm-dot-green" aria-hidden="true" />
                      <span>
                        <strong>Open Document Center &amp; Transparency:</strong> Inside the
                        Document Center at{' '}
                        <a
                          href={INDIA_PARTNERSHIPS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="fvm-india-link"
                        >
                          www.clark-asia.com/about/india-partnerships
                        </a>
                        , government authorities, municipal bodies, engineering partners, and the
                        public can inspect the official Memorandum of Understanding between MoHUA
                        and Clark Construction, examine program objectives, and verify authentic
                        institutional engagement records reflecting zero-incident safety and ethical
                        compliance.
                      </span>
                    </li>
                    <li>
                      <span className="fvm-dot-green" aria-hidden="true" />
                      <span>
                        <strong>MoHUA Contact Number:</strong> For inquiries and verification
                        regarding the MoHUA partnership, please call{' '}
                        <a href="tel:01123783001" className="fvm-india-link">
                          011-23783001
                        </a>
                        .
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="fvm-india-footer">
            <span className="fvm-india-footer-note">
              Opens official MoHUA Document Center in a new tab
            </span>
            <div className="fvm-india-actions">
              <button type="button" className="fvm-btn-close" onClick={handleDismissAll}>
                Close
              </button>
              <button type="button" className="fvm-btn-visit" onClick={handleVisit}>
                Visit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

