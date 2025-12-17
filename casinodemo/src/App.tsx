import React from 'react';
import './styles/main.scss';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Hero from './components/Hero';
import GameSlider from './components/GameSlider';
import ChatSidebar from './components/ChatSidebar';

function App() {
  return (
    <div className="app-container">
      {/* Left Navigation */}
      <Sidebar />

      {/* Main Center Content */}
      <main className="main-content">
        <Header />
        <Hero />
        <GameSlider />
      </main>

      {/* Right Chat Panel */}
      <ChatSidebar />
    </div>
  );
}

export default App;
