import React, { useEffect } from "react";
import "./Portfolio.css";
import { Link } from "react-router";

import Cursor from "../../components/Cursor/Cursor";
import Transition from "../../components/Transition/Transition";
import BackButton from "../../components/BackButton/BackButton";

import { ReactLenis } from "@studio-freight/react-lenis";

import { IoMdArrowForward } from "react-icons/io";
import { IoIosArrowRoundForward } from "react-icons/io";
import { useLanguage } from "../../contexts/LanguageContext";

const Portfolio = () => {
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
            <h1>Designer Portfolio Project</h1>
          </div>
        </section>

        <section className="sp-details">
          <div className="container">
            <div className="sp-details-col">
              <p className="sp-details-name">Designer Portfolio Project</p>

              <div className="sp-tags">
                <p>ViteJS</p>
                <p>React</p>
                <p>GSAP</p>
                <p>Customease</p>
                <p>UI/UX Design</p>
                <p>Figma</p>
              </div>

              <div className="sp-date">
                <p>2024</p>
              </div>

              <div className="sp-link">
                <a href="https://eportfolio-s3.netlify.app/" target="_blank" rel="noopener noreferrer">
                  <button>
                    <div className="icon">
                      <IoIosArrowRoundForward size={16} />
                    </div>
                    Visit Live Website
                  </button>
                </a>
              </div>
            </div>
            <div className="sp-details-col">
              <p>{t('projectOverview')}</p>
              <p>
                {t('portfolioOverview')}
              </p>
            </div>
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>Design Process & Iterations</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                The project began with a complete redesign approach, moving from an existing portfolio to a 
                brand-new concept. The design process included multiple iterations, from initial Figma prototypes 
                to final implementation, incorporating feedback and modern design principles throughout.
              </p>
            </div>
          </div>
        </section>

        <section className="sp-img">
          <div className="container">
            <img src="https://eportfolio-s3.netlify.app/images/lo_evidence/figma_screenshot_portfolio_v1.png" alt="First portfolio prototype in Figma" />
            <p style={{ textAlign: 'center', marginTop: '10px', fontSize: '14px', color: '#666' }}>First portfolio prototype in Figma</p>
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <a href="https://www.figma.com/design/LMvJRtCYhyKhZqmFHyJnzE/Personal-Portfolio-Design-(Copy)?node-id=0-1&t=Pe85i3ffoegKoQd5-1" target="_blank" rel="noopener noreferrer" style={{ 
                display: 'inline-block', 
                padding: '12px 24px', 
                backgroundColor: '#000', 
                color: '#fff', 
                textDecoration: 'none', 
                borderRadius: '4px',
                fontWeight: '500'
              }}>
                🔗 View Initial Figma Prototype
              </a>
            </div>
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>Inspirations & Brand Development</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                Extensive research into modern design trends and portfolio examples informed the new direction. 
                A comprehensive brand guide was developed to ensure consistency across all visual elements, 
                typography, and color schemes.
              </p>
            </div>
          </div>
        </section>

        <section className="sp-img">
          <div className="container">
            <img src="https://eportfolio-s3.netlify.app/images/lo_evidence/portfolio_inspirations.png" alt="Inspirations for new portfolio" />
            <p style={{ textAlign: 'center', marginTop: '10px', fontSize: '14px', color: '#666' }}>Inspirations for new portfolio</p>
            <img src="https://eportfolio-s3.netlify.app/images/lo_evidence/portfolio_brand_guide.png" alt="Brand guide for the new portfolio" style={{ marginTop: '30px' }} />
            <p style={{ textAlign: 'center', marginTop: '10px', fontSize: '14px', color: '#666' }}>Brand guide for the new portfolio</p>
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>Refined Prototype</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                Based on feedback and design research, a refined high-fidelity prototype was created, 
                incorporating modern design principles and improved user experience patterns.
              </p>
            </div>
          </div>
        </section>

        <section className="sp-img">
          <div className="container">
            <img src="https://eportfolio-s3.netlify.app/images/lo_evidence/portfolio_new_prototype.png" alt="New portfolio prototype in Figma" />
            <p style={{ textAlign: 'center', marginTop: '10px', fontSize: '14px', color: '#666' }}>New portfolio prototype in Figma</p>
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <a href="https://www.figma.com/design/tZ8yAb0f9gtZKVFsNwVTSc/Personal-Portfolio-V3?t=YezfbNfBipM9ZP0K-1" target="_blank" rel="noopener noreferrer" style={{ 
                display: 'inline-block', 
                padding: '12px 24px', 
                backgroundColor: '#000', 
                color: '#fff', 
                textDecoration: 'none', 
                borderRadius: '4px',
                fontWeight: '500'
              }}>
                🔗 View Refined Figma Prototype
              </a>
            </div>
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>Prototype vs. Final Implementation</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                The final implementation successfully translated the design concepts into a fully functional 
                website, maintaining the visual integrity while adding interactive elements and smooth animations.
              </p>
            </div>
          </div>
        </section>

        <section className="sp-img">
          <div className="container">
            <h4 style={{ marginBottom: '20px' }}>Learning Outcomes Page Comparison</h4>
            <img src="https://eportfolio-s3.netlify.app/images/lo_evidence/portfolio_lo_prototype.png" alt="LO page prototype" />
            <p style={{ textAlign: 'center', marginTop: '10px', fontSize: '14px', color: '#666' }}>Left: Prototype</p>
            <img src="https://eportfolio-s3.netlify.app/images/lo_evidence/portfolio_lo_dev.png" alt="LO page after development" style={{ marginTop: '30px' }} />
            <p style={{ textAlign: 'center', marginTop: '10px', fontSize: '14px', color: '#666' }}>Right: Final Implementation</p>
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>{t('technologiesUsed')}</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                <strong>Frontend Framework:</strong> ViteJS for fast development and build processes<br/>
                <strong>UI Library:</strong> React for component-based architecture<br/>
                <strong>Animations:</strong> GSAP for smooth, professional animations<br/>
                <strong>Animation Plugin:</strong> Customease for advanced easing functions<br/>
                <strong>Design Tool:</strong> Figma for prototyping and design iterations<br/>
                <strong>Deployment:</strong> Netlify for hosting and continuous deployment
              </p>
            </div>
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>Key Features</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                • Responsive design optimized for all devices<br/>
                • Smooth GSAP animations and transitions<br/>
                • Interactive user interface elements<br/>
                • Clean, modern aesthetic with consistent branding<br/>
                • Fast loading times with ViteJS optimization<br/>
                • Professional portfolio presentation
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
                The complete source code is available on GitHub, showcasing the implementation of modern 
                web technologies and design principles. The live website demonstrates the final result 
                with all animations and interactions.
              </p>
              <div style={{ marginTop: '20px', display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href="https://eportfolio-s3.netlify.app/" target="_blank" rel="noopener noreferrer" style={{ 
                  display: 'inline-block', 
                  padding: '12px 24px', 
                  backgroundColor: '#000', 
                  color: '#fff', 
                  textDecoration: 'none', 
                  borderRadius: '4px',
                  fontWeight: '500'
                }}>
                  🌐 Visit Live Website
                </a>
                <a href="https://github.com/neverlinked/eportfolio-s3" target="_blank" rel="noopener noreferrer" style={{ 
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
                  <p>Designer Portfolio Project</p>
                </div>
              </div>
              <div className="credits-col">
                <div className="credits-header">
                  <p>Type</p>
                </div>
                <div className="credits-copy">
                  <p>Portfolio Website</p>
                </div>
              </div>
            </div>

            <div className="divider"></div>

            <div className="credits-row">
              <div className="credits-col">
                <div className="credits-header">
                  <p>Technologies</p>
                </div>
                <div className="credits-copy">
                  <p>ViteJS, React, GSAP, Customease</p>
                </div>
              </div>
              <div className="credits-col">
                <div className="credits-header">
                  <p>Design Tools</p>
                </div>
                <div className="credits-copy">
                  <p>Figma</p>
                </div>
              </div>
            </div>

            <div className="divider"></div>

            <div className="credits-row">
              <div className="credits-col">
                <div className="credits-header">
                  <p>Live Website</p>
                </div>
                <div className="credits-copy">
                  <p>
                    <a href="https://eportfolio-s3.netlify.app/" target="_blank" rel="noopener noreferrer" style={{ color: '#000', textDecoration: 'underline' }}>
                      https://eportfolio-s3.netlify.app/
                    </a>
                  </p>
                </div>
              </div>
              <div className="credits-col">
                <div className="credits-header">
                  <p>GitHub Repository</p>
                </div>
                <div className="credits-copy">
                  <p>
                    <a href="https://github.com/neverlinked/eportfolio-s3" target="_blank" rel="noopener noreferrer" style={{ color: '#000', textDecoration: 'underline' }}>
                      https://github.com/neverlinked/eportfolio-s3
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="next-project">
          <div className="next-project-img">
            <img src="/projects/creative_portfolio.png" alt="Designer Portfolio Project" />
          </div>

          <div className="container">
            <a href="https://eportfolio-s3.netlify.app/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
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

export default Transition(Portfolio);
