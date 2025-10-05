import React, { useEffect } from "react";
import "./Finance.css";
import { Link } from "react-router";

import Cursor from "../../components/Cursor/Cursor";
import Transition from "../../components/Transition/Transition";
import BackButton from "../../components/BackButton/BackButton";

import { ReactLenis } from "@studio-freight/react-lenis";

import { IoMdArrowForward } from "react-icons/io";
import { IoIosArrowRoundForward } from "react-icons/io";
import { useLanguage } from "../../contexts/LanguageContext";

const Finance = () => {
  const { t } = useLanguage();
  
  useEffect(() => {
    const scrollTimeout = setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }, 0);

    return () => clearTimeout(scrollTimeout);
  }, []);

  return (
    <ReactLenis root>
      <Cursor />
      <div className="sample-project">
        <BackButton />

        <section className="sp-title">
          <div className="container">
            <h1>Finance Dashboard App (MERN + ML)</h1>
          </div>
        </section>

        <section className="sp-details">
          <div className="container">
            <div className="sp-details-col">
              <p className="sp-details-name">Finance Dashboard App</p>

              <div className="sp-tags">
                <p>MERN Stack</p>
                <p>Machine Learning</p>
                <p>TypeScript</p>
                <p>React</p>
                <p>MongoDB</p>
                <p>Data Visualization</p>
              </div>

              <div className="sp-date">
                <p>2024</p>
              </div>

              <div className="sp-link">
                <a href="https://github.com/neverlinked/finance-mern-app" target="_blank" rel="noopener noreferrer">
                  <button>
                    <div className="icon">
                      <IoIosArrowRoundForward size={16} />
                    </div>
                    {t('viewGitHub')}
                  </button>
                </a>
              </div>
            </div>
            <div className="sp-details-col">
              <p>{t('projectOverview')}</p>
              <p>
                {t('financeOverview')}
              </p>
            </div>
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>{t('technologiesUsed')}</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                <strong>Frontend:</strong><br/>
                • React + TypeScript<br/>
                • Vite – fast build & dev environment<br/>
                • Redux Toolkit – state management<br/>
                • Material UI (MUI) – UI components<br/>
                • Recharts – charts and data visualization<br/><br/>
                
                <strong>Backend:</strong><br/>
                • Node.js<br/>
                • Express.js<br/>
                • MongoDB with Mongoose<br/>
                • Machine learning logic for forecasting
              </p>
            </div>
          </div>
        </section>

        <section className="sp-img">
          <div className="container">
            <img src="https://github.com/neverlinked/finance-mern-app/raw/main/client/public/db_preview.png" alt="Finance Dashboard Interface" />
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>{t('keyFeatures')}</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                • Interactive finance dashboard with KPIs<br/>
                • Machine learning predictions for revenue & expenses<br/>
                • Dynamic charts and graphs<br/>
                • RESTful API with modular endpoints<br/>
                • Scalable architecture (client + server separation)<br/>
                • Real-time data visualization<br/>
                • Responsive design for all devices
              </p>
            </div>
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>{t('financeMLIntegration')}</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                {t('financeMLText')}
              </p>
            </div>
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>{t('sourceCode')}</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                The complete source code, documentation, and implementation details are available on GitHub. 
                This includes the full MERN stack implementation, machine learning models, API endpoints, 
                and frontend components.
              </p>
              <div style={{ marginTop: '20px' }}>
                <a href="https://github.com/neverlinked/finance-mern-app" target="_blank" rel="noopener noreferrer" style={{ 
                  display: 'inline-block', 
                  padding: '12px 24px', 
                  backgroundColor: '#000', 
                  color: '#fff', 
                  textDecoration: 'none', 
                  borderRadius: '4px',
                  fontWeight: '500'
                }}>
                  🔗 {t('viewGitHub')}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="credits">
          <div className="container">
            <h2>Project Details</h2>

            <div className="credits-row">
              <div className="credits-col">
                <div className="credits-header">
                  <p>Project</p>
                </div>
                <div className="credits-copy">
                  <p>Finance Dashboard App (MERN + ML)</p>
                </div>
              </div>
              <div className="credits-col">
                <div className="credits-header">
                  <p>Type</p>
                </div>
                <div className="credits-copy">
                  <p>Full-Stack Web Application</p>
                </div>
              </div>
            </div>

            <div className="divider"></div>

            <div className="credits-row">
              <div className="credits-col">
                <div className="credits-header">
                  <p>Architecture</p>
                </div>
                <div className="credits-copy">
                  <p>MERN Stack (MongoDB, Express, React, Node.js)</p>
                </div>
              </div>
              <div className="credits-col">
                <div className="credits-header">
                  <p>Specialization</p>
                </div>
                <div className="credits-copy">
                  <p>Machine Learning Integration</p>
                </div>
              </div>
            </div>

            <div className="divider"></div>

            <div className="credits-row">
              <div className="credits-col">
                <div className="credits-header">
                  <p>Frontend</p>
                </div>
                <div className="credits-copy">
                  <p>React + TypeScript, Material UI, Redux Toolkit</p>
                </div>
              </div>
              <div className="credits-col">
                <div className="credits-header">
                  <p>Backend</p>
                </div>
                <div className="credits-copy">
                  <p>Node.js, Express.js, MongoDB, ML Algorithms</p>
                </div>
              </div>
            </div>

            <div className="divider"></div>

            <div className="credits-row">
              <div className="credits-col">
                <div className="credits-header">
                  <p>GitHub Repository</p>
                </div>
                <div className="credits-copy">
                  <p>
                    <a href="https://github.com/neverlinked/finance-mern-app" target="_blank" rel="noopener noreferrer" style={{ color: '#000', textDecoration: 'underline' }}>
                      https://github.com/neverlinked/finance-mern-app
                    </a>
                  </p>
                </div>
              </div>
              <div className="credits-col">
                <div className="credits-header">
                  <p>Repository Status</p>
                </div>
                <div className="credits-copy">
                  <p>Public repository with complete source code</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="next-project">
          <div className="next-project-img">
            <img src="/projects/mern_app.png" alt="Finance MERN App" />
          </div>

          <div className="container">
            <a href="https://github.com/neverlinked/finance-mern-app" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="next-project-header">
                <div className="next-project-icon">
                  <h1>
                    <IoMdArrowForward />
                  </h1>
                </div>
                <div className="next-project-title">
                  <h1>{t('viewSourceCode')}</h1>
                </div>
              </div>
            </a>
          </div>
        </section>
      </div>
    </ReactLenis>
  );
};

export default Transition(Finance);
