import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import HeroBanner from '@/components/HeroBanner';
import GamesSection from '@/components/GamesSection';
import LiveChat from '@/components/LiveChat';
import '@/styles/main.scss';

const Dashboard = () => {
  return (
    <div className="casino-layout">
      <Header />
      <Sidebar />
      <main className="main-content">
        <HeroBanner />
        <GamesSection />
      </main>
      <LiveChat />
    </div>
  );
};

export default Dashboard;
