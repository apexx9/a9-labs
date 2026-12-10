import NewsletterForm from "./NewsletterForm";

const exploreLinks = [
  { label: "About Us", href: "#about" },
  { label: "Focus Areas", href: "#focus" },
  { label: "Our Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Cookie Policy", href: "#" },
];

const socialLinks = [
  { label: "X", href: "#", icon: "fa-brands fa-x-twitter" },
  { label: "LinkedIn", href: "#", icon: "fa-brands fa-linkedin-in" },
  { label: "GitHub", href: "#", icon: "fa-brands fa-github" },
  { label: "Email", href: "#contact", icon: "fa-solid fa-envelope" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>A9Labs</h3>
            <p>
              Independent Engineering &amp; Technology Company. Developing integrated
              electromechanical and computational systems.
            </p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <ul>
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links">
            <h4>Legal</h4>
            <ul>
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4>Stay Updated</h4>
            <p>
              Subscribe to our newsletter for the latest engineering research and
              company updates.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 A9Labs. Engineering Intelligent Systems.</p>
          <div className="social-icons" aria-label="Social links">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} aria-label={link.label}>
                <i className={link.icon} aria-hidden="true"></i>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
