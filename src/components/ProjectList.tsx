const rows = [
  { name: "Mechanical Systems", type: "Engineering", status: "Active", area: "CAD / Simulation" },
  { name: "Embedded Systems", type: "Electronics", status: "Active", area: "PCB / Firmware" },
  { name: "Autonomous Robotics", type: "Robotics", status: "R&D", area: "Control / Navigation" },
  { name: "Computational Systems", type: "Computing", status: "Active", area: "Modelling / Algorithms" },
];

export default function ProjectList() {
  return (
    <div className="property-list">
      {rows.map((row) => (
        <div className="list-row gsap-list-row" key={row.name}>
          <div className="col-name">{row.name}</div>
          <div className="col-type">{row.type}</div>
          <div className="col-status">{row.status}</div>
          <div className="col-area">{row.area}</div>
          <div className="col-icon" aria-hidden="true">
            <i className="fa-solid fa-arrow-right"></i>
          </div>
        </div>
      ))}
    </div>
  );
}
