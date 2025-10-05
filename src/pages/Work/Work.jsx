import React, { useEffect } from "react";
import "./Work.css";
import { Link } from "react-router";

import Cursor from "../../components/Cursor/Cursor";
import Transition from "../../components/Transition/Transition";
import BackButton from "../../components/BackButton/BackButton";

import { ReactLenis } from "@studio-freight/react-lenis";

import { IoMdArrowForward } from "react-icons/io";
import { IoIosArrowRoundForward } from "react-icons/io";
import { useLanguage } from "../../contexts/LanguageContext";

const Work = () => {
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
            <h1>{t('logicallTitle')}</h1>
          </div>
        </section>

        <section className="sp-details">
          <div className="container">
            <div className="sp-details-col">
              <p className="sp-details-name">Logicall AI Package Tracking</p>

              <div className="sp-tags">
                <p>Computer Vision</p>
                <p>YOLO</p>
                <p>Python</p>
                <p>Machine Learning</p>
                <p>OpenCV</p>
                <p>Barcode Detection</p>
              </div>

              <div className="sp-date">
                <p>2024</p>
              </div>

              <div className="sp-link">
                <a href="https://github.com/neverlinked/package-tracking" target="_blank" rel="noopener noreferrer">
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
              <p>{t('logicallAssignment')}</p>
              <p>
                {t('logicallAssignmentText')}
              </p>
            </div>
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>{t('logicallSolution')}</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                {t('logicallSolutionText')}
              </p>
            </div>
          </div>
        </section>

        <section className="sp-img">
          <div className="container">
            <img src="/projects/package_tracking.png" alt="Logicall Package Tracking System" />
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>Barcode Detection & Data Processing</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                After linking each box to its items, we scan each item's barcode. Our solution works with 
                both the collected data and real-time input. After the barcode detection is complete, we 
                save the data into a CSV file for further processing and analysis.
              </p>
            </div>
          </div>
        </section>

        <section className="sp-img">
          <div className="container">
            <img src="https://raw.githubusercontent.com/neverlinked/package-tracking/main/pictures/Screenshot%202025-07-02%20205500.png" alt="Logicall AI Package Tracking System Interface" />
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>{t('technologiesUsed')}</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                <strong>Python</strong> - Core programming language<br/>
                <strong>OpenCV</strong> - Computer vision and image processing<br/>
                <strong>YOLO</strong> - Object detection model<br/>
                <strong>pyzbar</strong> - Barcode detection library<br/>
                <strong>scikit-learn</strong> - Machine learning utilities<br/>
                <strong>CSV</strong> - Data storage and export<br/>
                <strong>Training Epochs</strong> - Model optimization
              </p>
            </div>
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>Source Code & Resources</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                The complete source code, documentation, and implementation details are available on GitHub. 
                This includes the trained YOLO model, barcode detection algorithms, database scripts, and 
                all the data processing components.
              </p>
              <div style={{ marginTop: '20px' }}>
                <a href="https://github.com/neverlinked/package-tracking" target="_blank" rel="noopener noreferrer" style={{ 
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

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>Partners & Institutions</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                This project was developed in collaboration with Logicall and Fontys ICT, 
                combining industry expertise with academic research to create an innovative 
                solution for automated package tracking.
              </p>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                gap: '40px', 
                marginTop: '30px',
                flexWrap: 'wrap'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <img 
                    src="https://raw.githubusercontent.com/neverlinked/package-tracking/main/pictures/logicall-logo.png" 
                    alt="Logicall Logo" 
                    style={{ 
                      maxHeight: '60px', 
                      maxWidth: '200px',
                      filter: 'grayscale(100%)',
                      opacity: '0.8'
                    }} 
                  />
                  <p style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>Logicall</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <img 
                    src="https://github.com/neverlinked/package-tracking/raw/main/pictures/fontys-logo.png" 
                    alt="Fontys ICT Logo" 
                    style={{ 
                      maxHeight: '60px', 
                      maxWidth: '200px',
                      filter: 'grayscale(100%)',
                      opacity: '0.8'
                    }} 
                  />
                  <p style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>Fontys ICT</p>
                </div>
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
                  <p>Logicall AI Package Tracking</p>
                </div>
              </div>
              <div className="credits-col">
                <div className="credits-header">
                  <p>Client</p>
                </div>
                <div className="credits-copy">
                  <p>
                    <a href="https://logicall.com" target="_blank" rel="noopener noreferrer" style={{ color: '#000', textDecoration: 'underline' }}>
                      Logicall (https://logicall.com)
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="divider"></div>

            <div className="credits-row">
              <div className="credits-col">
                <div className="credits-header">
                  <p>Institution</p>
                </div>
                <div className="credits-copy">
                  <p>Fontys ICT</p>
                </div>
              </div>
              <div className="credits-col">
                <div className="credits-header">
                  <p>Project Type</p>
                </div>
                <div className="credits-copy">
                  <p>Group Project</p>
                </div>
              </div>
            </div>

            <div className="divider"></div>

            <div className="credits-row">
              <div className="credits-col">
                <div className="credits-header">
                  <p>Challenge</p>
                </div>
                <div className="credits-copy">
                  <p>Automate processing of 150,000+ monthly returns</p>
                </div>
              </div>
              <div className="credits-col">
                <div className="credits-header">
                  <p>Solution</p>
                </div>
                <div className="credits-copy">
                  <p>AI-powered box and product detection with barcode scanning</p>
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
                    <a href="https://github.com/neverlinked/package-tracking" target="_blank" rel="noopener noreferrer" style={{ color: '#000', textDecoration: 'underline' }}>
                      https://github.com/neverlinked/package-tracking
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
            <img src="/projects/package_tracking.png" alt="Logicall Project" />
          </div>

          <div className="container">
            <a href="https://github.com/neverlinked/package-tracking" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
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

export default Transition(Work);
