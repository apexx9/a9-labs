"use client";

export default function NewsletterForm() {
  return (
    <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
      <input
        type="email"
        placeholder="Your email address"
        aria-label="Email address"
        required
      />
      <button type="submit" aria-label="Subscribe">
        <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </button>
    </form>
  );
}
