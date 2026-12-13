import React from 'react';
import { useTranslation } from 'react-i18next';

const Inscriptions: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="inscriptions" className="section" aria-labelledby="inscriptions-title">
      <h2 id="inscriptions-title">{t('inscriptions.title')}</h2>

      <h3>{t('inscriptions.rulesTitle')}</h3>
      <ol className="inscriptions-rules">
        <li>{t('inscriptions.rule1')}</li>
        <li>{t('inscriptions.rule2')}</li>
        <li>{t('inscriptions.rule3')}</li>
      </ol>

      <button className="inscriptions-btn" onClick={
        () => {window.open("https://forms.cloud.microsoft/e/jJkD4V8dxk", "_blank", "noopener,noreferrer")}
        }>{t('inscriptions.inscribe-link')}
      </button>


      <style>{`
        .inscriptions-rules {
          padding-left: 1.5rem;
          font-size: 1.2rem;
          color: var(--text-secondary);
          line-height: 1.5em;
        }

        .inscriptions-rules li {
          padding: 0.3rem 0;
        }

        .inscriptions-rules li::marker {
          color: var(--accent-color);
          font-weight: bold;
        }

        .inscriptions-btn {
          margin-top: 1.2em;
          width: 9em;
          align-self: center;
          font-size: 1.1rem;
          padding: 0.8rem 0rem;
          animation: pulse 3s infinite;
        }
      `}</style>
    </section>
  );
};

export default Inscriptions;
