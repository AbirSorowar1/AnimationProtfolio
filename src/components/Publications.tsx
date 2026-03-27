import "./styles/Publications.css";

const Publications = () => {
  return (
    <div className="publications-section section-container" id="publications">
      <div className="publications-container">
        <h2>
          Research & <span>Publications</span>
        </h2>
        <div className="publications-info">
          <div className="publication-card">
            <div className="publication-header">
              <h3>Comparative Forecasting of Sustainable and Green Energy Demand Across Bangladesh's Divisions Using Classical and Deep Learning Models</h3>
              <div className="publication-meta">
                <span className="pub-year">2024</span>
                <span className="pub-type">Conference Paper</span>
              </div>
            </div>
            <div className="publication-details">
              <p><strong>Publisher:</strong> IEEE</p>
              <p><strong>Authors:</strong> Shakib Ibna Sorowar Abir, Dr. Rahman, Dr. Ahmed</p>
              <div className="publication-keywords">
                <strong>Keywords:</strong>
                <span className="keyword">Deep Learning</span>
                <span className="keyword">Energy Forecasting</span>
                <span className="keyword">Bangladesh</span>
                <span className="keyword">LSTM</span>
                <span className="keyword">ARIMA</span>
              </div>
              <p><strong>Citations:</strong> 2</p>
            </div>
            <a href="https://ieeexplore.ieee.org/document/11381781" target="_blank" rel="noopener noreferrer" className="pub-link">
              View Publication →
            </a>
          </div>

          <div className="publication-card">
            <div className="publication-header">
              <h3>Analyzing CO2 Emissions using Machine Learning and Explainable AI: A Case Study of Natural Gas-Fired Powered Plant in Bangladesh</h3>
              <div className="publication-meta">
                <span className="pub-year">2024</span>
                <span className="pub-type">Conference Paper</span>
              </div>
            </div>
            <div className="publication-details">
              <p><strong>Publisher:</strong> IEEE</p>
              <p><strong>Authors:</strong> Shakib Ibna Sorowar Abir, Dr. Rahman, Dr. Ahmed</p>
              <div className="publication-keywords">
                <strong>Keywords:</strong>
                <span className="keyword">Machine Learning</span>
                <span className="keyword">CO2 Emissions</span>
                <span className="keyword">Explainable AI</span>
                <span className="keyword">Energy</span>
                <span className="keyword">Bangladesh</span>
              </div>
              <p><strong>Citations:</strong> 2</p>
            </div>
            <a href="https://ieeexplore.ieee.org/document/11013818" target="_blank" rel="noopener noreferrer" className="pub-link">
              View Publication →
            </a>
          </div>

          <div className="publication-card upcoming">
            <div className="publication-header">
              <h3>DeepWeeds: Vision Transformers for Image Classification with Self-Supervised Pretraining</h3>
              <div className="publication-meta">
                <span className="pub-year">2025</span>
                <span className="pub-type">In Preparation</span>
              </div>
            </div>
            <div className="publication-details">
              <p><strong>Journal:</strong> IEEE Transactions on Pattern Analysis and Machine Intelligence</p>
              <p><strong>Status:</strong> In Preparation</p>
            </div>
          </div>
        </div>

        <div className="publication-stats">
          <div className="stat-box">
            <h4>2</h4>
            <p>Publications</p>
          </div>
          <div className="stat-box">
            <h4>4</h4>
            <p>Total Citations</p>
          </div>
          <div className="stat-box">
            <h4>3</h4>
            <p>Co-authors</p>
          </div>
          <div className="stat-box">
            <h4>94%</h4>
            <p>Accuracy</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Publications;
