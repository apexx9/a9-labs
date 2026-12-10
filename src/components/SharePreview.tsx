type Preview = {
  label: string;
  eyebrow: string;
  url: string;
  domain: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  action: string;
};

const previews: Preview[] = [
  {
    label: "Website",
    eyebrow: "Share the site",
    url: "https://a9labs.com",
    domain: "a9labs.com",
    title: "A9Labs — Engineering Intelligent Systems",
    description:
      "Independent engineering and technology company developing integrated electromechanical and computational systems.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Engineering workspace",
    action: "Visit site",
  },
  {
    label: "Article",
    eyebrow: "Share an article",
    url: "https://a9labs.com/insights/designing-autonomous-systems",
    domain: "a9labs.com/insights",
    title: "Designing Autonomous Systems for the Real World",
    description:
      "A practical look at how mechanical design, embedded electronics, and control software come together in reliable machines.",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Robotics system in a lab",
    action: "Read article",
  },
];

function PreviewCard({ preview }: { preview: Preview }) {
  return (
    <div className="share-preview-item gsap-share-card">
      <p className="share-preview-label">
        <span className="share-preview-label-dot" aria-hidden="true"></span>
        {preview.eyebrow}
      </p>
      <a
        href={preview.url}
        target="_blank"
        rel="noopener noreferrer"
        className="preview-card"
        aria-label={`${preview.label}: ${preview.title}`}
      >
        <div className="preview-card-image-wrap">
          <img src={preview.image} alt={preview.imageAlt} className="preview-card-image" loading="lazy" />
        </div>
        <div className="preview-card-content">
          <div className="preview-card-source">
            <span className="preview-card-favicon" aria-hidden="true">A9</span>
            <span className="preview-card-domain">{preview.domain}</span>
          </div>
          <h3 className="preview-card-title">{preview.title}</h3>
          <p className="preview-card-description">{preview.description}</p>
          <div className="preview-card-meta">
            <span className="preview-card-action">
              {preview.action}
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </span>
            <span className="preview-card-url" aria-hidden="true">{preview.url.replace("https://", "")}</span>
          </div>
        </div>
      </a>
    </div>
  );
}

export default function SharePreview() {
  return (
    <section className="share-preview-section" id="insights" aria-labelledby="share-preview-heading">
      <div className="share-preview-header gsap-fade-up">
        <div>
          <span className="subtitle">03</span>
          <h2 id="share-preview-heading">
            Built to be
            <br />
            shared.
          </h2>
        </div>
        <p className="share-preview-lead">
          Clear previews for the main site and for individual stories, so every link carries the right context.
        </p>
      </div>

      <div className="share-preview-grid">
        {previews.map((preview) => (
          <PreviewCard key={preview.label} preview={preview} />
        ))}
      </div>
    </section>
  );
}
