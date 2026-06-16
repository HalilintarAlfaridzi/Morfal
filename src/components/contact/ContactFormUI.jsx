import { useState } from "react";
import Button from "../common/Button";

export default function ContactFormUI() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="card-premium space-y-5 p-6 sm:p-8">
      <div>
        <label className="mb-2 block text-sm font-medium text-ink">Name</label>
        <input type="text" placeholder="Your name" className="input-premium" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-ink">Email</label>
        <input type="email" placeholder="you@example.com" className="input-premium" />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-ink">Message</label>
        <textarea
          rows="5"
          placeholder="Tell MORFAL what you need"
          className="input-premium resize-none"
        />
      </div>
      <Button type="submit" className="w-full justify-center">
        Send Message
      </Button>
      <p className="text-sm leading-7 text-muted">
        This contact form is a static UI demo. For real ordering, please contact MORFAL
        through WhatsApp.
      </p>
      {submitted ? (
        <div className="rounded border border-gold/25 bg-gold/10 px-4 py-3 text-sm text-brown">
          Form submitted as a frontend-only demo. No backend request was sent.
        </div>
      ) : null}
    </form>
  );
}
