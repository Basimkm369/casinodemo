import React from 'react';
import {
  FaGift,
  FaTrophy,
  FaQuestionCircle,
  FaCog,
  FaGlobe,
} from 'react-icons/fa';

const Header = () => {
  return (
    <header className="top-header">
      <div className="logo-area">
        CASINO <span>DEMO</span>
      </div>

      <div className="stats-area">
        <div className="stat-item">
          <FaGift className="icon" />
          <span>Daily Free</span>
        </div>
        <div className="stat-item">
          <FaTrophy className="icon" />
          <span>Ranks</span>
        </div>
        <div className="stat-item">
          <FaQuestionCircle className="icon" />
          <span>Help</span>
        </div>
      </div>

      <div className="auth-area">
        <div className="stat-item">
          <FaGlobe />
          <span>ENG</span>
        </div>
        <button className="btn btn-login">Log in</button>
        <button className="btn btn-signup">Sign up</button>
        <FaCog className="settings-icon" />
      </div>
    </header>
  );
};

export default Header;
