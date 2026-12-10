const focusAreas = [
  {
    id: "mechanical",
    variant: "card-1",
    title: "Mechanical Engineering",
    description: (
      <>
        CAD, simulation, and engineering
        <br />
        analysis for robust product design.
      </>
    ),
  },
  {
    id: "electronics",
    variant: "card-2",
    title: "Electronics & Embedded",
    description: (
      <>
        Circuit design, PCB development,
        <br />
        and embedded computing.
      </>
    ),
  },
  {
    id: "robotics",
    variant: "card-3",
    title: "Robotics & Autonomous",
    description: (
      <>
        Intelligent control, navigation,
        <br />
        and automation.
      </>
    ),
  },
] as const;

export default function FocusAreas() {
  return (
    <section className="listings-section" id="focus">
      <div className="listings-header gsap-fade-up">
        <div>
          <span className="subtitle">01</span>
          <h2>
            Our Core
            <br />
            Engineering Focus
          </h2>
        </div>
        <button className="btn-outline" type="button">
          View All Domains
          <span className="btn-icon-circle">
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </span>
        </button>
      </div>

      <div className="cards-container">
        {focusAreas.map((area) => (
          <article key={area.id} className={`card ${area.variant} gsap-card`}>
            <div className="card-content">
              <div className="top-text">
                <h3 className="card-title">{area.title}</h3>
                <p>{area.description}</p>
              </div>
              <div className="arrow-btn" style={{ alignSelf: "flex-end" }} aria-hidden="true">
                <i className="fa-solid fa-arrow-right"></i>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
