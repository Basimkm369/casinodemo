import { FaChartBar, FaDice, FaDrum, FaGem, FaHome, FaSkull } from 'react-icons/fa';
import { GiCardRandom, GiCrossedSwords } from 'react-icons/gi';

const navItems = [
  { id: 'home', icon: <FaHome /> },
  { id: 'battles', icon: <GiCrossedSwords /> },
  { id: 'roulette', icon: <FaDice /> },
  { id: 'drums', icon: <FaDrum /> },
  { id: 'cards', icon: <GiCardRandom /> },
  { id: 'stats', icon: <FaChartBar /> },
  { id: 'gems', icon: <FaGem /> },
  { id: 'skulls', icon: <FaSkull /> },
];

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar__logo" aria-label="Casino Demo">CD</div>
      <nav className="sidebar__nav">
        {navItems.map((item, index) => (
          <button
            key={item.id}
            className={`nav-item ${index === 0 ? 'active' : ''}`}
            type="button"
            aria-label={item.id}
          >
            {item.icon}
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
