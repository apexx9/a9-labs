export default function AnnouncementBar() {
  return (
    <div className="announcement-bar" role="status" aria-label="Announcement">
      <div className="announcement-inner">
        <p className="announcement-text">
          <span className="announcement-strong">Join GitHub Copilot Day</span>, live on December 15. New product announcements, practical demos, live coding, special guests, and a few surprises.
          <a href="#" className="announcement-link">
            Join us live
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </a>
        </p>
      </div>
    </div>
  );
}
