import React from 'react';
import './Hero.css';
import handIcon from '../Assets/hand_icon.png';
import arrowIcon from '../Assets/arrow.png';
import heroImage from '../Assets/hero_image.png';

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-left">
        <h2>NEW ARRIVALS ONLY</h2>
        <div>
          <div className="hero-hand-icon">
            <p>new</p>
            <img src={handIcon} alt="hand icon" />
          </div>
          <p>collection</p>
          <p>for everyone</p>
        </div>
        <button className="hero-latest-btn">
          <span>Latest Collection</span>
          <img src={arrowIcon} alt="arrow icon" />
        </button>
      </div>

      <div className="hero-right">
        <img src={heroImage} alt="Hero" />
      </div>
    </div>
  );
};

export default Hero;
