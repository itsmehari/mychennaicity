"use client";

import { useState } from "react";
import { BUTTER_PDF_ASSET, BUTTER_PDF_FILENAME } from "@/content/guides/homemade-butter-chennai";

type Copy = {
  pdfTitle: string;
  pdfBody: string;
  email: string;
  phone: string;
  either: string;
  submit: string;
  pending: string;
  done: string;
  honeypot: string;
};

export function ButterPdfGate({
  locale,
  copy,
}: {
  locale: "en" | "ta";
  copy: Copy;
}) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "pending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("pending");
    setMessage("");
    try {
      const res = await fetch("/api/downloads/homemade-butter-mistakes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          phone,
          company,
          locale,
          asset: BUTTER_PDF_ASSET,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setStatus("error");
        setMessage(data?.error ?? (locale === "ta" ? "பதிவிறக்கம் ஆகவில்லை." : "The download did not start."));
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = BUTTER_PDF_FILENAME;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setStatus("done");
      setMessage(copy.done);
    } catch {
      setStatus("error");
      setMessage(locale === "ta" ? "இணைப்பு தடைப்பட்டது." : "The connection failed.");
    }
  }

  return (
    <form className="butter-pdf" onSubmit={onSubmit}>
      <h3 className="swm-aeo__subhead">{copy.pdfTitle}</h3>
      <p className="swm-aeo__context">{copy.pdfBody}</p>
      <p className="swm-aeo__context">{copy.either}</p>
      <div className="butter-pdf__fields">
        <label className="butter-pdf__label">
          {copy.email}
          <input
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            maxLength={120}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="butter-pdf__input"
          />
        </label>
        <label className="butter-pdf__label">
          {copy.phone}
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            placeholder="98400 11223"
            maxLength={16}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="butter-pdf__input"
          />
        </label>
      </div>
      <label className="butter-pdf__honeypot" aria-hidden="true">
        {copy.honeypot}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </label>
      <button type="submit" className="butter-pdf__submit" disabled={status === "pending"}>
        {status === "pending" ? copy.pending : copy.submit}
      </button>
      {message ? (
        <p className="butter-pdf__status" role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
