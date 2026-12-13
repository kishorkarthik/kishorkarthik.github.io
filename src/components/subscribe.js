"use client";

import { useState } from "react";

export default function Subscribe() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    window.open(
      "https://kishorkarthik.substack.com/subscribe",
      "_blank",
      "noopener,noreferrer"
    );

    setStatus("success");
    setEmail("");
  };

  return (
    <section id="Subscribe">
      <form onSubmit={handleSubmit} className="subscribe-form">
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="Email ID | New posts straight to your inbox."
          placeholder="Email ID | New posts straight to your inbox."
          required
          className="subscribe-input"
        />
        <button type="submit" className="subscribe-submit">
          Subscribe
        </button>
      </form>

      {status === "success" && (
        <p className="subscribe-status">
          Complete your subscription in the Substack tab that just opened.
        </p>
      )}
    </section>
  );
}
