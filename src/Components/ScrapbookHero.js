import React from 'react';
import './ScrapbookHero.css';
import userImg from '../images/user_original.jpg';

const ScrapbookHero = () => {
  return (
    <div className="scrapbook-container">
      {/* Background Paper Texture */}
      <div className="paper-texture"></div>

      {/* Header Text */}
      <div className="top-right-handle">@REALLYGREATSITE</div>
      
      <h1 className="portfolio-text">portfolio</h1>

      <div className="images-container">
        {/* Top Left Polaroid */}
        <div className="polaroid top-left">
          <div className="tape top-left-tape"></div>
          <div className="image-wrapper">
            <img src={userImg} alt="User Original Portrait" />
          </div>
          <div className="tape bottom-left-tape"></div>
        </div>

        {/* Center Cutout Section */}
        <div className="center-cutout">
          <div className="paper-scrap"></div>
          <img className="cutout-image" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop" alt="Center Slot" />
        </div>

        {/* Bottom Right Polaroid */}
        <div className="polaroid bottom-right">
          <div className="tape top-right-tape"></div>
          <div className="image-wrapper">
            <img src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop" alt="Bottom Right Slot" />
          </div>
          <div className="tape bottom-right-tape"></div>
        </div>
      </div>

      <div className="footer-name">THANGADEEPAK</div>
    </div>
  );
};

export default ScrapbookHero;
