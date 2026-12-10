export default function AnnouncementBar() {
  return (
    <div className="announcement-bar" role="status" aria-label="Announcement">
      <div className="announcement-inner">
        <p className="announcement-text">
          <span className="announcement-strong">A9Labs</span> is building integrated mechanical, electronic, and computational systems for real-world machines.
          <a href="#focus" className="announcement-link">
            Explore our work
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </a>
        </p>
      </div>
    </div>
  );
}
