"use client";

import { useState, type FormEvent } from "react";

const field = "mt-2 block w-full border border-soft/70 bg-white/50 px-4 py-3 text-base focus-visible:outline-sea user-invalid:border-red-800";

// The site has no mail backend: the form writes the email and the visitor sends it.
export function EnquiryForm({ email }: { email: string }) {
  const [draft, setDraft] = useState<{ href: string; text: string } | null>(null);
  const [copied, setCopied] = useState<"" | "done" | "failed">("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const details = [["Name", get("name")], ["Phone", get("phone")], ["Project", get("type")], ["Location", get("place")]]
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`);
    const text = [...details, "", get("message")].join("\r\n");
    const href = `mailto:${email}?subject=${encodeURIComponent(`Consultation request: ${get("type")}`)}&body=${encodeURIComponent(text)}`;
    setDraft({ href, text });
    setCopied("");
    window.location.assign(href);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft?.text ?? "");
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
      <label>Name<input name="name" required pattern=".*\S.*" title="Enter your name" maxLength={100} autoComplete="name" className={field} /></label>
      <label>Phone (optional)<input name="phone" type="tel" maxLength={30} autoComplete="tel" className={field} /></label>
      <label>Project type
        <select name="type" className={field}>
          {["Home", "Hotel or restaurant", "Office or retail", "Landscape", "Other"].map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label>Location (optional)<input name="place" maxLength={100} className={field} /></label>
      <label className="sm:col-span-2">Your project<textarea name="message" required maxLength={1200} rows={6} className={field} /></label>
      <div className="sm:col-span-2">
        <button className="btn btn-solid w-full sm:w-auto">Write the email</button>
        <p className="mt-4 text-soft">This opens your email app with the message ready to send.</p>
      </div>
      <div role="status" className="sm:col-span-2">
        {draft && (
          <div className="bg-sand p-6">
            <p>If your email app did not open, send this to <a className="link" href={draft.href}>{email}</a>:</p>
            <p className="mt-4 wrap-anywhere whitespace-pre-line">{draft.text}</p>
            <button type="button" onClick={copy} className="btn btn-line mt-5">Copy the message</button>
            {copied && <p className="mt-3">{copied === "done" ? "Copied." : "Copying is blocked in this browser. Select the text above instead."}</p>}
          </div>
        )}
      </div>
    </form>
  );
}
