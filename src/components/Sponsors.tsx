import React, { useTransition } from "react";
import { useTranslation } from "react-i18next";

import laboratorio from '../assets/logos/Logo_lab_redondeado.png'

const Sponsors: React.FC = () => {
    const { t } = useTranslation();

    return (
      <section id="sponsors" className="section" aria-labelledby="Sponsors section">
        <h2 id="sponsors title">{t('sponsors.title')}</h2>
          <div className="sections">
            <div>
              <h3>{t('sponsors.sponsors')}</h3>
              <div className="sponsors">
                <div className="sponsor-item">
                  <p className="subtitle">{t('sponsors.soon')}</p>
                </div>
                <div className="sponsor-item">
                  <p className="subtitle">{t('sponsors.soon')}</p>
                </div>
                <div className="sponsor-item">
                  <p className="subtitle">{t('sponsors.soon')}</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3>{t('sponsors.collaborators')}</h3>
              <div className="sponsors">
                <div className="sponsor-item-logo">
                  <img className='sponsor-logo' src={laboratorio} alt='Logo of Laboratorio e centro demostrador de ciberseguridade en produtos con elementos dixitais da Xunta de Galicia'/>
                </div>
              </div>
            </div>
          </div>

          <p style={{ alignSelf: 'center', textAlign: 'center' }}>{t('sponsors.companies')} <a href='mailto:capturaabandeira@proton.me'>capturaabandeira@proton.me</a></p>

          <style>{`
            .sponsors {
              display: flex;
              flex-wrap: wrap;
              justify-content: space-evenly;
              gap: 1rem;
              padding: 1rem 0rem 3rem 0rem;
            }

            .sponsor-item {
              border-radius: 15px; 
              border: solid 1px var(--accent-color);
              padding: 3rem 3rem;
              max-width: 220px;
              background: var(--bg-primary);
            }

            .sponsor-item-logo {
              border-radius: 15px; 
              border: solid 1px var(--accent-color);
              width: 220px;
              background: var(--bg-primary);
            }

            .sponsor-logo {
              max-width: 220px;
              height: 100%;
            }

            @media (max-width: 576px) {
              .sponsors {
                flex-direction: column;
                align-items: center;
              }
            }

            @media (min-width: 1200px) {
              .sections {
                display: flex;
                gap: 2rem;
                justify-content: space-around;
              }
            }
          `}</style>
        </section>
    )
}

export default Sponsors;