import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { FaChessKnight, FaCalendarAlt } from 'react-icons/fa';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const games = [
  {
    id: 1,
    name: 'Dragon Chest',
    img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80',
    color: '#9b59b6',
  },
  {
    id: 2,
    name: 'Wizard Chest',
    img: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&q=80',
    color: '#3498db',
  },
  {
    id: 3,
    name: 'Fairy Chest',
    img: 'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?w=500&q=80',
    color: '#e74c3c',
  },
  {
    id: 4,
    name: 'Phoenix Chest',
    img: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=500&q=80',
    color: '#f1c40f',
  },
  {
    id: 5,
    name: 'Mystic Ruin',
    img: 'https://images.unsplash.com/photo-1605806616949-1e87b487bc2a?w=500&q=80',
    color: '#e67e22',
  },
  {
    id: 6,
    name: 'Celestial',
    img: 'https://images.unsplash.com/photo-1536697246787-1f7ae568d89a?w=500&q=80',
    color: '#1abc9c',
  },
];

const GameSlider = () => {
  return (
    <div className="games-section">
      <div className="section-header">
        <h2>
          <FaChessKnight /> Games
        </h2>
        <button className="filter-btn">
          <FaCalendarAlt /> Daily
        </button>
      </div>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
        }}
      >
        {games.map((game) => (
          <SwiperSlide key={game.id}>
            <div className="game-card">
              <img src={game.img} alt={game.name} />
              <div
                className="overlay"
                style={{ borderBottom: `2px solid ${game.color}` }}
              >
                <h4 style={{ color: game.color }}>{game.name}</h4>
                <div className="play-btn">Play now</div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default GameSlider;
