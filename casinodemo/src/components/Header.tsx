import { FaCog, FaGift, FaQuestionCircle, FaTrophy, FaUsers } from 'react-icons/fa';

const quickStats = [
  { id: 'players', icon: <FaUsers />, label: '12,351' },
  { id: 'daily', icon: <FaGift />, label: 'Daily Free' },
  { id: 'ranks', icon: <FaTrophy />, label: 'Ranks' },
  { id: 'help', icon: <FaQuestionCircle />, label: 'Help' },
];

const Header = () => {
  return (
    <header className="top-header">
      <div className="logo-area">
        <span className="logo-primary">CASINO</span> <span className="logo-accent">DEMO</span>
      </div>

      <div className="stats-area">
        {quickStats.map((stat) => (
          <div key={stat.id} className="stat-item">
            <span className="icon">{stat.icon}</span>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>

      <div className="auth-area">
        <button className="pill language" type="button">
          <span className="flag">EN</span>
          ENG
        </button>
        <button className="pill ghost" type="button">
          Log in
        </button>
        <button className="pill solid" type="button">
          Sign up
        </button>
        <button className="icon-btn" type="button" aria-label="settings">
          <FaCog />
        </button>
      </div>
    </header>
  );
};

export default Header;
