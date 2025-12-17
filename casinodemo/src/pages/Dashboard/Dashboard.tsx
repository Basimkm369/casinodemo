import ChatSidebar from '../../components/ChatSidebar';
import GameSlider from '../../components/GameSlider';
import Header from '../../components/Header';
import Hero from '../../components/Hero';
import Sidebar from '../../components/Sidebar';
import '../../styles/main.scss';

const Dashboard = () => {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <div className="content-width">
          <Header />
          <Hero />
          <GameSlider />
        </div>
      </main>
      <ChatSidebar />
    </div>
  );
};

export default Dashboard;
