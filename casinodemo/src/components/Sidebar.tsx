import React from 'react';
import {
  FaHome,
  FaGamepad,
  FaChartBar,
  FaGem,
  FaDice,
  FaLayerGroup,
} from 'react-icons/fa';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="nav-item active">
        <FaHome />
      </div>
      <div className="nav-item">
        <FaGamepad />
      </div>
      <div className="nav-item">
        <FaDice />
      </div>
      <div className="nav-item">
        <FaLayerGroup />
      </div>
      <div className="nav-item">
        <FaChartBar />
      </div>
      <div className="nav-item">
        <FaGem />
      </div>
    </aside>
  );
};

export default Sidebar;
