"use client";

import { useState } from "react";
import { sendEmail } from "@/lib/email";

const email = "devdavidrobert@gmail.com";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const mailto =
    "mailto:" +
    email +
    "?subject=" +
    encodeURIComponent("Portfolio enquiry") +
    "&body=" +
    encodeURIComponent(form.message + "\n\n" + form.name + "\n" + form.email);

  return (
    <div className="content-page">
      <div className="page-intro">
        <p className="eyebrow">Contact</p>
        <h1 className="page-heading">Start a conversation</h1>
        <p>For web builds, data reporting, or software roles, send a note below or reach out directly by email.</p>
      </div>
      <div className="contact-grid">
        <div className="contact-fallback">
          <h2>Email</h2>
          <a href={"mailto:" + email}>{email}</a>
          <p className="contact-social-first">
            <a href="https://www.linkedin.com/in/david-robert-ny/" target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          </p>
          <p className="contact-social">
            <a href="https://github.com/devdavidrobert" target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </p>
        </div>
        <form
          className="contact-form"
          onSubmit={async (event) => {
            event.preventDefault();
            setStatus("sending");
            setErrorMessage("");
            const result = await sendEmail({
              from_name: form.name,
              reply_to: form.email,
              message: form.message,
              website: form.website,
            });
            if (result.success) {
              setStatus("sent");
              setForm({ name: "", email: "", message: "", website: "" });
            } else {
              setStatus("error");
              setErrorMessage(result.error || "");
            }
          }}
        >
          <div className="honeypot-field" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
          </div>

          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            maxLength={5000}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <button className="button-primary" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <div aria-live="polite" className="contact-fallback">
            {status === "sent" && <p>Message sent. Thank you for reaching out — I’ll reply soon.</p>}
            {status === "error" && (
              <p>
                {errorMessage ? `${errorMessage} ` : "Delivery failed. "}
                <a href={mailto}>Open it in your email app</a>
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
