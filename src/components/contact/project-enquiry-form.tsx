"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { Arrow } from "@/components/ui/arrow";
import { buildEnquiryDraft, enquiryServices, type EnquiryDraft } from "@/lib/project-enquiry";
import styles from "./project-enquiry-form.module.css";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ProjectEnquiryForm({ email, contactHref, fallbackHref }: {
  email: string;
  contactHref: string;
  fallbackHref: string;
}) {
  // Prevent native submission before hydration, including when JS is disabled.
  const ready = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [draft, setDraft] = useState<EnquiryDraft | null>(null);
  const [copyStatus, setCopyStatus] = useState("");
  const prepareButton = useRef<HTMLButtonElement>(null);
  const previewHeading = useRef<HTMLHeadingElement>(null);
  const previewText = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (draft) previewHeading.current?.focus();
  }, [draft]);

  useEffect(() => {
    const button = prepareButton.current;
    if (!button) return;
    const media = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let frame = 0, x = 0, y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      button.style.removeProperty("--prepare-x");
      button.style.removeProperty("--prepare-y");
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse" || button.matches(":disabled, :focus-visible, :active")) { reset(); return; }
      x = event.clientX; y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!media.matches || document.hidden || button.matches(":disabled, :focus-visible, :active")) { reset(); return; }
        const rect = button.getBoundingClientRect();
        const transform = getComputedStyle(button).transform;
        const matrix = transform === "none" ? null : new DOMMatrixReadOnly(transform);
        const left = rect.left - (matrix?.m41 ?? 0);
        const top = rect.top - (matrix?.m42 ?? 0);
        if (!rect.width || !rect.height || x < left || x > left + rect.width || y < top || y > top + rect.height) { reset(); return; }
        button.style.setProperty("--prepare-x", `${((x - left) / rect.width - .5) * 3}px`);
        button.style.setProperty("--prepare-y", `${((y - top) / rect.height - .5) * 2}px`);
      });
    };
    button.addEventListener("pointermove", move);
    button.addEventListener("pointerleave", reset);
    button.addEventListener("pointercancel", reset);
    button.addEventListener("pointerdown", reset);
    button.addEventListener("focus", reset);
    media.addEventListener("change", reset);
    window.addEventListener("scroll", reset, { passive: true });
    window.addEventListener("resize", reset);
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      reset();
      button.removeEventListener("pointermove", move);
      button.removeEventListener("pointerleave", reset);
      button.removeEventListener("pointercancel", reset);
      button.removeEventListener("pointerdown", reset);
      button.removeEventListener("focus", reset);
      media.removeEventListener("change", reset);
      window.removeEventListener("scroll", reset);
      window.removeEventListener("resize", reset);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const read = (key: string) => String(values.get(key) ?? "").trim();

    const name = form.elements.namedItem("name") as HTMLInputElement;
    const message = form.elements.namedItem("message") as HTMLTextAreaElement;
    name.setCustomValidity(read("name") ? "" : "Please enter your name.");
    message.setCustomValidity(read("message").length >= 15 ? "" : "Please add at least 15 characters about your project.");
    if (!form.reportValidity()) return;

    // Values originate from labelled controls; no draft data is submitted to a server.
    setCopyStatus("");
    setDraft(buildEnquiryDraft(contactHref, {
      name: read("name"), email: read("email"), business: read("business"),
      website: "", service: values.getAll("service").map(String).filter(value => enquiryServices.some(service => service === value)).join(", ") || "Not specified", timeline: "",
      message: read("message"),
    }));
  }

  function edit(event: FormEvent<HTMLFormElement>) {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLSelectElement) {
      event.target.setCustomValidity("");
    }
    if (draft) setDraft(null);
    if (copyStatus) setCopyStatus("");
  }

  async function copyDraft() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.body);
      setCopyStatus("Draft copied. Paste it into a new email with the recipient and subject above.");
    } catch {
      previewText.current?.focus();
      previewText.current?.select();
      setCopyStatus("Clipboard unavailable. The draft text is selected; copy it manually.");
    }
  }

  return (
    <div className={styles.wrapper}>
      <noscript>
        <style>{"#project-enquiry-form{display:none}"}</style>
        <div className={styles.fallback}>
          <p>The draft builder needs JavaScript. You can still tell us about your project by email.</p>
          <a className={styles.primary} href={fallbackHref}>Open a project email <Arrow diagonal /></a>
        </div>
      </noscript>

      <form id="project-enquiry-form" method="post" onSubmit={prepare} onInput={edit} aria-describedby="enquiry-note">
        <fieldset disabled={!ready} className={styles.fields}>
          <legend className={styles.legend}>Your details</legend>
          <div className={styles.grid}>
            <div className={styles.field}>
              <label htmlFor="enquiry-name">Your name <span>*</span></label>
              <input id="enquiry-name" name="name" autoComplete="name" placeholder="Full name" required maxLength={80} />
            </div>
            <div className={styles.field}>
              <label htmlFor="enquiry-email">Email address <span>*</span></label>
              <input id="enquiry-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
            </div>
            <div className={styles.field}>
              <label htmlFor="enquiry-business">Business name <span>(optional)</span></label>
              <input id="enquiry-business" name="business" autoComplete="organization" placeholder="Business name" maxLength={100} />
            </div>
          </div>
          <fieldset className={styles.serviceGroup}>
            <legend>What can we help you with? <span>(optional)</span></legend>
            {enquiryServices.map(service => (
              <label className={styles.serviceOption} key={service}>
                <input type="checkbox" name="service" value={service} />
                <span>{service}</span>
              </label>
            ))}
          </fieldset>
          <div className={styles.field}>
            <label htmlFor="enquiry-message">Tell us about your project <span>*</span></label>
            <textarea id="enquiry-message" name="message" rows={6} required minLength={15} maxLength={1000}
              placeholder="A little about your ideas, goals or requirements..."
              aria-describedby="enquiry-message-note" />
            <p id="enquiry-message-note" className={styles.hint}>15–1,000 characters. Please do not include passwords, payment details or confidential information.</p>
          </div>
          <div className={styles.prepare}>
            <button ref={prepareButton} className={styles.primary} type="submit"><span className={styles.buttonArrow} aria-hidden="true"><Arrow diagonal /></span>Prepare email draft</button>
            <p id="enquiry-note" className={styles.hint}>This prepares an email draft on your device. Nothing is submitted, sent or stored by the website. You review and send it using your email app.</p>
          </div>
        </fieldset>
      </form>

      {draft && (
        <section className={styles.preview} aria-labelledby="enquiry-preview-title">
          <p className="eyebrow">Review your enquiry</p>
          <h3 id="enquiry-preview-title" ref={previewHeading} tabIndex={-1}>Your draft is ready.</h3>
          <p>Review the details, then open your email application and send it when you&apos;re ready. No message has been sent yet.</p>
          <dl className={styles.draftDetails}>
            <div><dt>To</dt><dd>{email}</dd></div>
            <div><dt>Subject</dt><dd>{draft.subject}</dd></div>
          </dl>
          <div className={styles.field}>
            <label htmlFor="enquiry-draft">Message</label>
            <textarea id="enquiry-draft" ref={previewText} value={draft.body.replace(/\r\n/g, "\n")} readOnly rows={10} />
          </div>
          <div className={styles.actions}>
            <a className={styles.primary} href={draft.href}>Open in email app <Arrow diagonal /></a>
            <button className={styles.secondary} type="button" onClick={copyDraft}>Copy message</button>
          </div>
          <p className={styles.hint}>No email app? Copy the message into your usual webmail. Edit the fields above to prepare another draft.</p>
          <p className={styles.status} role="status">{copyStatus}</p>
        </section>
      )}
    </div>
  );
}
