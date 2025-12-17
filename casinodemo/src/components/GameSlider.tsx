import { FaCalendarAlt, FaChessKnight } from 'react-icons/fa';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import celestialImg from '../assets/game-celestial.png';
import dragonImg from '../assets/game-dragon.png';
import fairyImg from '../assets/game-fairy.png';
import mysticImg from '../assets/game-mystic.png';
import phoenixImg from '../assets/game-phoenix.png';
import wizardImg from '../assets/game-wizard.png';

import 'swiper/css';
import 'swiper/css/navigation';

const games = [
  { id: 1, name: 'Dragon Chest', img: dragonImg, color: '#b436f5' },
  { id: 2, name: 'Wizard Chest', img: wizardImg, color: '#37c3ff' },
  { id: 3, name: 'Fairy Chest', img: fairyImg, color: '#ff5b7d' },
  { id: 4, name: 'Phoenix Chest', img: phoenixImg, color: '#f0781f' },
  { id: 5, name: 'Mystic Ruin', img: mysticImg, color: '#9b7bff' },
  { id: 6, name: 'Celestial Chest', img: celestialImg, color: '#55c7ff' },
];

const GameSlider = () => {
  return (
    <section className="games-section">
      <div className="section-header">
        <h2>
          <FaChessKnight /> Games
        </h2>
        <button className="filter-btn" type="button">
          <FaCalendarAlt /> Daily
        </button>
      </div>

      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={16}
        slidesPerView={1.15}
        breakpoints={{
          600: { slidesPerView: 2.1 },
          900: { slidesPerView: 3.1 },
          1100: { slidesPerView: 4.1 },
          1400: { slidesPerView: 5.1 },
        }}
      >
        {games.map((game) => (
          <SwiperSlide key={game.id}>
            <div className="game-card">
              <img src={game.img} alt={game.name} />
              <div className="game-card__overlay">
                <button
                  className="play-btn"
                  type="button"
                  style={{ background: `linear-gradient(135deg, ${game.color}, #ffffff33)` }}
                >
                  Play now
                </button>
                <div className="game-card__title" style={{ color: game.color }}>
                  {game.name}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default GameSlider;
