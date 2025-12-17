import heroImage from '../assets/hero-treasure.png';

const Hero = () => {
  return (
    <section className="hero-section">
      <div
        className="hero-card"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="hero-card__overlay" />
        <div className="hero-card__content">
          <p className="hero-eyebrow">
            CASINO <span>DEMO</span>
          </p>
          <h1>
            Sign up today and
            <br />
            receive $1,000
          </h1>
          <button className="cta-btn">Sign up</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
