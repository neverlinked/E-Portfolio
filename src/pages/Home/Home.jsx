import { useEffect, useState, useRef } from "react";
import "./Home.css";
import { Link } from "react-router";

import HeroGradient from "../../components/HeroGradient/HeroGradient";
import NavBar from "../../components/NavBar/NavBar";
import Cursor from "../../components/Cursor/Cursor";
import Transition from "../../components/Transition/Transition";

import { projects } from "./projects";

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import SplitType from "split-type";
import ReactLenis from "@studio-freight/react-lenis";

import { HiArrowRight } from "react-icons/hi";
import { RiArrowRightDownLine } from "react-icons/ri";
import { useLanguage } from "../../contexts/LanguageContext";

const Home = () => {
  const manifestoRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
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

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 900);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.create({
      trigger: ".footer",
      start: "top 80%",
      onEnter: () => {
        document.querySelector(".footer").classList.add("light");
      },
      onLeaveBack: () => {
        document.querySelector(".footer").classList.remove("light");
      },
    });

    if (!isMobile) {
      gsap.set(".project", { opacity: 0.35 });
    }

    if (!isMobile) {
      const projects = document.querySelectorAll(".project");

      projects.forEach((project) => {
        const projectImg = project.querySelector(".project-img img");

        project.addEventListener("mouseenter", () => {
          gsap.to(project, {
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
          });

          gsap.to(projectImg, {
            scale: 1.2,
            duration: 0.5,
            ease: "power2.out",
          });
        });

        project.addEventListener("mouseleave", () => {
          gsap.to(project, {
            opacity: 0.35,
            duration: 0.5,
            ease: "power2.out",
          });

          gsap.to(projectImg, {
            scale: 1,
            duration: 0.5,
            ease: "power2.out",
          });
        });
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [isMobile]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const manifestoText = new SplitType(".manifesto-title h1", {
      types: ["words", "chars"],
      tagName: "span",
      wordClass: "word",
      charClass: "char",
    });

    const style = document.createElement("style");
    style.textContent = `
       .word {
         display: inline-block;
         margin-right: 0em;
       }
       .char {
         display: inline-block;
       }
     `;
    document.head.appendChild(style);

    gsap.set(manifestoText.chars, {
      opacity: 0.25,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".manifesto",
        start: "top 35%",
        end: "bottom 75%",
        scrub: true,
        markers: false,
      },
    });

    manifestoText.chars.forEach((char, index) => {
      tl.to(
        char,
        {
          opacity: 1,
          duration: 0.1,
          ease: "none",
        },
        index * 0.1
      );
    });

    gsap.to(".marquee-text", {
      scrollTrigger: {
        trigger: ".marquee",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
        markers: false,
        onUpdate: (self) => {
          const moveAmount = self.progress * -1000;
          gsap.set(".marquee-text", {
            x: moveAmount,
          });
        },
      },
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      manifestoText.revert();
      style.remove();
    };
  }, []); // Empty dependency array - will run on mount and when component updates

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const rows = document.querySelectorAll(".row");
    const isMobileView = window.innerWidth <= 900;

    const getStartX = (index) => {
      const direction = index % 2 === 0 ? 1 : -1;
      return direction * (isMobileView ? 150 : 300);
    };

    if (rows.length > 0) {
      rows.forEach((row, index) => {
        const existingTrigger = ScrollTrigger.getAll().find(
          (st) => st.trigger === ".gallery" && st.vars?.targets === row
        );
        if (existingTrigger) {
          existingTrigger.kill();
        }

        const startX = getStartX(index);

        gsap.set(row, { x: startX });

        gsap.to(row, {
          scrollTrigger: {
            trigger: ".gallery",
            start: "top bottom",
            end: "bottom top",
            scrub: isMobileView ? 0.5 : 1,
            onUpdate: (self) => {
              const moveAmount = startX * (1 - self.progress);
              gsap.set(row, {
                x: moveAmount,
              });
            },
          },
        });
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [isMobile]);

  return (
    <ReactLenis root>
      <div className="home">
        <Cursor />
        <NavBar />
        <section className="hero" id="hero">
          <HeroGradient />
          <div className="header-container">
            <div className="header h-1">
              <h1>Creative</h1>
              <h1>Developer</h1>
            </div>
            <div className="header h-2">
              <h1>AI </h1>
              <h1>Engineer</h1>
            </div>
            <div className="header h-3">
              <h1>Creatieve</h1>
              <h1>ontwikkelaar</h1>
            </div>
            <div className="header h-4">
              <h1>ＡＩ</h1>
              <h1>エンジニア</h1>
            </div>
          </div>
        </section>

        <section className="work" id="work">
          <div className="container">
            <div className="work-header">
              <HiArrowRight size={13} />
              <p>{t('selectedProjects')}</p>
            </div>

            <div className="projects">
              <div className="project-col">
                {projects
                  .filter((project) => project.column === 1)
                  .map((project) => (
                    <Link to={project.link} key={project.id}>
                      <div className="project">
                        <div className="project-img">
                          <img src={project.image} alt="Project Thumbnail" />
                          <div className="project-overlay">
                            <span>{t(project.overlayKey)}</span>
                          </div>
                        </div>
                        <div className="project-name">
                          <h2>{project.title}</h2>
                        </div>
                        <div className="project-description">
                          <p>{project.description}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>

              <div className="project-col">
                {projects
                  .filter((project) => project.column === 2)
                  .map((project) => (
                    <Link to={project.link} key={project.id}>
                      <div className="project">
                        <div className="project-img">
                          <img src={project.image} alt="Project Thumbnail" />
                          <div className="project-overlay">
                            <span>{t(project.overlayKey)}</span>
                          </div>
                        </div>
                        <div className="project-name">
                          <h2>{project.title}</h2>
                        </div>
                        <div className="project-description">
                          <p>{project.description}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </section>


        <section className="manifesto" id="manifesto" ref={manifestoRef}>
          <div className="container">
            <div className="manifesto-header">
              <HiArrowRight size={13} />
              <p>{t('manifesto')}</p>
            </div>
            <div className="manifesto-title">
              <h1>
                {t('manifestoDescription')}
              </h1>
            </div>
          </div>
        </section>

        <section className="processes">
          <div className="container">
            <div className="process">
              <div className="process-title">
                <RiArrowRightDownLine />
                <p>{t('manifestoSubtitle')}</p>
              </div>
              <div className="process-info">
                <div className="process-icon">
                  <div className="process-icon-wrapper">
                    <img src="/processes/icon-1.png" alt="" />
                  </div>
                </div>
                <div className="process-description">
                  <p>
                    Front-end experience: React, Next.js, Tailwind CSS, TypeScript, HTML, CSS, Figma
                    <br></br>

                    <br></br>
                    Back-end experience: Node.js, Express, MongoDB, MySQL, PostgreSQL, Javascript, Python, Django, Java, C#, PHP
                  </p>
                </div>
              </div>
            </div>

            <div className="process">
              <div className="process-title">
                <RiArrowRightDownLine />
                <p>{t('manifestoTitle')}</p>
              </div>
              <div className="process-info">
                <div className="process-icon">
                  <div className="process-icon-wrapper">
                    <img src="/processes/icon-2.png" alt="" />
                  </div>
                </div>
                <div className="process-description">
                  <p>
                  Machine Learning & Deep Learning experience: Python, TensorFlow, PyTorch, Scikit-learn
<br></br><br></br>
Data analysis & exploration: Jupyter Notebook, Pandas, NumPy, Matplotlib
<br></br><br></br>
Additional: Computer Vision, Natural Language Processing
<br></br><br></br>
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        <div className="marquee">
          <div className="marquee-text">
            <h1>{t('marqueeText')}</h1>
          </div>
        </div>



        <section className="gallery">
          <div className="gallery-wrapper">
            <div className="row">
              <div className="img">
                <img src="/projects/package_tracking.png" alt="Logicall Package Tracking" />
              </div>
              <div className="img">
                <img src="/projects/mern_app.png" alt="Finance MERN App" />
              </div>
              <div className="img">
                <img src="/projects/creative_portfolio.png" alt="Designer Portfolio" />
              </div>
              <div className="img">
                <img src="/projects/stock_price.png" alt="Stock Prediction" />
              </div>
            </div>
            <div className="row">
              <div className="img">
                <img src="/projects/package_tracking.png" alt="Logicall Package Tracking" />
              </div>
              <div className="img">
                <img src="/projects/mern_app.png" alt="Finance MERN App" />
              </div>
              <div className="img">
                <img src="/projects/creative_portfolio.png" alt="Designer Portfolio" />
              </div>
              <div className="img">
                <img src="/projects/stock_price.png" alt="Stock Prediction" />
              </div>
            </div>
            <div className="row">
              <div className="img">
                <img src="/projects/package_tracking.png" alt="Logicall Package Tracking" />
              </div>
              <div className="img">
                <img src="/projects/mern_app.png" alt="Finance MERN App" />
              </div>
              <div className="img">
                <img src="/projects/creative_portfolio.png" alt="Designer Portfolio" />
              </div>
              <div className="img">
                <img src="/projects/stock_price.png" alt="Stock Prediction" />
              </div>
            </div>
            <div className="row">
              <div className="img">
                <img src="/projects/package_tracking.png" alt="Logicall Package Tracking" />
              </div>
              <div className="img">
                <img src="/projects/mern_app.png" alt="Finance MERN App" />
              </div>
              <div className="img">
                <img src="/projects/creative_portfolio.png" alt="Designer Portfolio" />
              </div>
              <div className="img">
                <img src="/projects/stock_price.png" alt="Stock Prediction" />
              </div>
            </div>
          </div>
        </section>


        <section className="footer" id="contact">
          <div className="container">
            <div className="footer-header">
              <HiArrowRight />
              <p>{t('contact')}</p>
            </div>

            <div className="footer-title">
              <h1>{t('contactTitle')}</h1>
            </div>

            <div className="footer-email">
              <p>{t('contactSubtitle')}</p>
              <h2>josifmitsanski@gmail.com</h2>
            </div>

          </div>
        </section>
      </div>
    </ReactLenis>
  );
};

export default Transition(Home);
