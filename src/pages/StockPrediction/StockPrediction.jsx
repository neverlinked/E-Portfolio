import React, { useEffect } from "react";
import "./StockPrediction.css";
import { Link } from "react-router";

import Cursor from "../../components/Cursor/Cursor";
import Transition from "../../components/Transition/Transition";
import BackButton from "../../components/BackButton/BackButton";

import { ReactLenis } from "@studio-freight/react-lenis";

import { IoMdArrowForward } from "react-icons/io";
import { IoIosArrowRoundForward } from "react-icons/io";
import { useLanguage } from "../../contexts/LanguageContext";

const StockPrediction = () => {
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
            <h1>Stock Trend Prediction: ML & LSTM Forecasting</h1>
          </div>
        </section>

        <section className="sp-details">
          <div className="container">
            <div className="sp-details-col">
              <p className="sp-details-name">Stock Trend Prediction</p>

              <div className="sp-tags">
                <p>Machine Learning</p>
                <p>LSTM</p>
                <p>Python</p>
                <p>TensorFlow</p>
                <p>Pandas</p>
                <p>Data Analysis</p>
              </div>

              <div className="sp-date">
                <p>2024</p>
              </div>

              <div className="sp-link">
                <a href="https://github.com/neverlinked/stock-trend-lstm" target="_blank" rel="noopener noreferrer">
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
                {t('stockOverview')}
              </p>
            </div>
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>Project Highlights</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                <strong>Data Source:</strong> Yahoo Finance (GOOG, 2015–2025)<br/>
                <strong>EDA:</strong> Seasonal trends, volatility analysis, high-volume days, outliers, and heatmaps<br/>
                <strong>Features:</strong> Moving Averages (SMA, EMA), volatility, seasonal breakdowns<br/>
                <strong>ML Baselines:</strong> Linear Regression, Random Forest (scikit-learn)<br/>
                <strong>DL Model:</strong> Multi-layer LSTM for sequential learning (TensorFlow/Keras)<br/>
                <strong>Results:</strong> Side-by-side comparison of actual vs predicted prices<br/>
                <strong>Reproducibility:</strong> Data cached locally, fixed splits, model saved
              </p>
            </div>
          </div>
        </section>

        <section className="sp-img">
          <div className="container">
            <img src="/projects/stock_price.png" alt="Stock Price Prediction Analysis" />
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>Exploratory Data Analysis (EDA)</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                Comprehensive analysis of Google stock data from 2015-2025, including seasonal trend analysis, 
                volatility patterns, high-volume day identification, and outlier detection. The EDA revealed 
                key insights about market behavior, seasonal patterns, and volume-price relationships that 
                informed the feature engineering process.
              </p>
            </div>
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>Feature Engineering</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                <strong>Moving Averages:</strong> Simple Moving Averages (SMA) and Exponential Moving Averages (EMA) for trend identification<br/>
                <strong>Volatility Measures:</strong> 30-day rolling volatility to capture market risk<br/>
                <strong>Seasonal Features:</strong> Monthly and seasonal breakdowns for pattern recognition<br/>
                <strong>Volume Analysis:</strong> High-volume day flags and volume-price relationships<br/>
                <strong>Technical Indicators:</strong> Price momentum and trend strength metrics
              </p>
            </div>
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>Machine Learning Approach</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                <strong>Baseline Models:</strong> Linear Regression and Random Forest for comparison<br/>
                <strong>Deep Learning Model:</strong> Multi-layer LSTM with dropout regularization<br/>
                <strong>Data Preparation:</strong> 100-day sequence windows for temporal learning<br/>
                <strong>Scaling:</strong> MinMaxScaler for normalized input features<br/>
                <strong>Training Split:</strong> 70% training, 30% testing with temporal integrity<br/>
                <strong>Evaluation:</strong> MSE and R² metrics with visual comparisons
              </p>
            </div>
          </div>
        </section>

        <section className="sp-img">
          <div className="container">
            <img src="/projects/stock_price.png" alt="LSTM Model Architecture" />
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>LSTM Model Architecture</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                <strong>Architecture:</strong> 4-layer stacked LSTM with dropout regularization<br/>
                <strong>Layers:</strong> 50 → 60 → 80 → 120 units with increasing complexity<br/>
                <strong>Dropout:</strong> 0.2, 0.3, 0.4, 0.5 for overfitting prevention<br/>
                <strong>Activation:</strong> ReLU for non-linear pattern learning<br/>
                <strong>Output:</strong> Dense layer for price prediction<br/>
                <strong>Training:</strong> Adam optimizer with 50 epochs<br/>
                <strong>Total Parameters:</strong> 178,761 trainable parameters
              </p>
            </div>
          </div>
        </section>

        <section className="sp-info">
          <div className="container">
            <div className="sp-info-title">
              <h3>Results & Performance</h3>
            </div>

            <div className="sp-info-desc">
              <p>
                <strong>Linear Regression:</strong> MSE: 3.76, R²: 0.998 - Basic baseline performance<br/>
                <strong>Random Forest:</strong> MSE: 3.73, R²: 0.998 - Slight improvement over linear<br/>
                <strong>LSTM Model:</strong> Significantly better pattern recognition and trend following<br/>
                <strong>Key Insights:</strong> LSTM successfully captured temporal dependencies and market patterns<br/>
                <strong>Visualization:</strong> Clear comparison between actual and predicted prices<br/>
                <strong>Model Persistence:</strong> Saved model for future predictions and analysis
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
                <strong>Data Processing:</strong> Pandas, NumPy for data manipulation and analysis<br/>
                <strong>Visualization:</strong> Matplotlib, Seaborn, Plotly for comprehensive data visualization<br/>
                <strong>Machine Learning:</strong> Scikit-learn for baseline models (Linear Regression, Random Forest)<br/>
                <strong>Deep Learning:</strong> TensorFlow/Keras for LSTM neural network implementation<br/>
                <strong>Data Source:</strong> Yahoo Finance API (yfinance) for real-time stock data<br/>
                <strong>Development:</strong> Jupyter Notebook for interactive analysis and documentation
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
                The complete project includes Jupyter notebooks with detailed analysis, Python scripts for 
                model training, and comprehensive documentation. All code is well-commented and includes 
                step-by-step explanations of the machine learning process.
              </p>
              <div style={{ marginTop: '20px' }}>
                <a href="https://github.com/neverlinked/stock-trend-lstm" target="_blank" rel="noopener noreferrer" style={{ 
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
                  <p>Stock Trend Prediction: ML & LSTM Forecasting</p>
                </div>
              </div>
              <div className="credits-col">
                <div className="credits-header">
                  <p>Type</p>
                </div>
                <div className="credits-copy">
                  <p>Machine Learning & Deep Learning</p>
                </div>
              </div>
            </div>

            <div className="divider"></div>

            <div className="credits-row">
              <div className="credits-col">
                <div className="credits-header">
                  <p>Data Source</p>
                </div>
                <div className="credits-copy">
                  <p>Yahoo Finance (GOOG, 2015-2025)</p>
                </div>
              </div>
              <div className="credits-col">
                <div className="credits-header">
                  <p>Models</p>
                </div>
                <div className="credits-copy">
                  <p>Linear Regression, Random Forest, LSTM</p>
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
                  <p>Python, TensorFlow, Pandas, Scikit-learn</p>
                </div>
              </div>
              <div className="credits-col">
                <div className="credits-header">
                  <p>Analysis</p>
                </div>
                <div className="credits-copy">
                  <p>EDA, Feature Engineering, Time Series</p>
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
                    <a href="https://github.com/neverlinked/stock-trend-lstm" target="_blank" rel="noopener noreferrer" style={{ color: '#000', textDecoration: 'underline' }}>
                      https://github.com/neverlinked/stock-trend-lstm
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
            <img src="/projects/stock_price.png" alt="Stock Prediction Project" />
          </div>

          <div className="container">
            <a href="https://github.com/neverlinked/stock-trend-lstm" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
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

export default Transition(StockPrediction);
