import heroImage from '../assets/hero-treasure.png';

const HeroBanner = () => {
  return (
    <section className="hero-banner">
      <img
        src={heroImage}
        alt="Treasure Chest"
        className="hero-banner__image"
      />
      <div className="hero-banner__content">
        <div className="hero-banner__badge">
          <span>CASINO</span>
          <span>DEMO</span>
        </div>
        <h1 className="hero-banner__title">SIGN UP TODAY AND RECEIVE $1,000</h1>
        <button className="btn-primary animate-pulse-glow w-fit">
          SIGN UP
        </button>
      </div>
    </section>
  );
};

export default HeroBanner;
