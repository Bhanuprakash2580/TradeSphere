"use client";

import { FormEvent, useRef, useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

export function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(result.error ?? "Unable to submit your inquiry.");
      }

      setStatus("success");
      setMessage(result.message ?? "Your inquiry has been received.");
      formRef.current?.reset();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to submit your inquiry.",
      );
    }
  }

  return (
    <form ref={formRef} className="inquiry-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input name="name" type="text" required minLength={2} maxLength={100} />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" required maxLength={254} />
        </label>
        <label>
          <span>Company <small>(optional)</small></span>
          <input name="company" type="text" maxLength={150} />
        </label>
        <label>
          <span>Phone <small>(optional)</small></span>
          <input name="phone" type="tel" maxLength={40} />
        </label>
        <label className="form-wide">
          <span>Inquiry type</span>
          <select name="inquiry_type" defaultValue="general" required>
            <option value="general">General inquiry</option>
            <option value="sourcing">Product sourcing</option>
            <option value="import">Import coordination</option>
            <option value="export">Export preparation</option>
          </select>
        </label>
        <label className="form-wide">
          <span>Message</span>
          <textarea
            name="message"
            required
            minLength={10}
            maxLength={3000}
            rows={6}
            placeholder="Share the product, destination, quantity, timeline, and any specifications."
          />
        </label>
      </div>
      <button
        className="button button-primary"
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Submit inquiry"}
      </button>
      {message && (
        <p
          className={status === "error" ? "form-message error" : "form-message"}
          role="status"
        >
          {message}
        </p>
      )}
    </form>
  );
}
