export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-split gsap-hero-split">
        <div className="hero-left">
          <h1 className="gsap-hero-title">
            Engineering
            <br />
            Intelligent
            <br />
            Systems.
          </h1>
        </div>
        <div className="hero-right" aria-hidden="true"></div>
      </div>
      <div className="hero-content gsap-hero-content">
        <p>
          Bringing mechanical, electronic, and computational engineering together
          to solve complex problems.
        </p>
        <button className="btn-outline" type="button">
          Our Capabilities
          <span className="btn-icon-circle">
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </span>
        </button>
      </div>
    </section>
  );
}
