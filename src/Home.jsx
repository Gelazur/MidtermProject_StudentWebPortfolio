import React from 'react';

function Home() {
  return (
    <div className="home-page">
      <div className="home-card">
        <div className="home-image-container">
          <img src="AzurProfile.jpg" alt="Ma. Angela Azur" className="home-image" />
        </div>

        <h1 className="home-title">Azur, Ma. Angela A.</h1>
        <p className="home-subtitle">Future fashion Designer</p>

        <div className="home-dots">
          <span className="home-dot"></span>
          <span className="home-dot"></span>
          <span className="home-dot"></span>
        </div>

        <div className="home-quote">
          "KEEP SKETCHING YOUR FUTURE."
        </div>

        <div className="home-contact">
          <div className="home-contact-item">
            <span className="home-contact-icon">📞</span> 09156953396
          </div>
          <div className="home-contact-item">
            <span className="home-contact-icon">✉️</span> angelaazure28@gmail.com
          </div>
          <div className="home-contact-item">
            <span className="home-contact-icon">📍</span> Brgy. Pinagturilan, STC
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;