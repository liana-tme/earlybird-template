"use client";

/*
 * WaitlistForm: one pill-shaped e-mail field with a dark round button inside it, on the right.
 *  - Field: height `field`, frosted glass over the clouds (fill `glass`, blur `glass`, `shadow-glass`: a bright
 *    top edge and a soft low shadow, no outline); hover and typing: fill `glass-strong`, typing adds a soft halo
 *    (`shadow-glass-focus`), --motion-field-duration. Text type-field, hint text-secondary.
 *  - Button: `field-inset` from the field's right edge, centred top to bottom, black, raised (shadow-raised),
 *    label type-button in `soft`. Hover: a stronger glow inside (shadow-raised-hover) and the label
 *    rolls up past the top edge and blurs away while a copy rolls in from below and sharpens
 *    (--motion-roll-duration, --ease-spring-roll; the button clips both).
 *    Loading: a turning ring instead of the label. Sent: the success label, then the visitor goes to
 *    `successHref`. E-mail app opened instead (no form service yet): the prepared label.
 *    Failed: red (error, shadow-raised-error) with the error label; typing again resets it.
 * Sending: see useStaticForm (form service address, or the visitor's e-mail app as a fallback).
 */
import { useRouter } from "next/navigation";
import { spamTrap, useStaticForm } from "./useStaticForm";
import styles from "./WaitlistForm.module.css";

export type WaitlistFormContent = {
  /** Address from your form service (Formspree, Basin, ...). Empty = the button opens the visitor's e-mail app instead. */
  action: string;
  /** Where that e-mail goes when `action` is empty. */
  fallbackEmail: string;
  /** Subject of that e-mail. */
  subject: string;
  /** The field: its name in the message, the hint inside it, and a label for screen readers. */
  field: { name: string; placeholder: string; label: string };
  /** Button words: normal, while sending (screen readers), sent, e-mail app opened, failed. Keep them short. */
  button: { idle: string; loading: string; success: string; prepared: string; error: string };
  /** Page the visitor goes to once the address is sent. */
  successHref: string;
};

export function WaitlistForm({ content }: { content: WaitlistFormContent }) {
  const router = useRouter();
  const { state, onSubmit, reset } = useStaticForm({
    action: content.action,
    fallbackEmail: content.fallbackEmail,
    subject: content.subject,
    onSuccess: () => router.push(content.successHref),
  });
  const label = state === "loading" ? content.button.idle : content.button[state];
  const failed = state === "error";

  return (
    <form onSubmit={onSubmit} className="relative w-full max-w-form">
      <input {...spamTrap} />
      <label className="block">
        <span className="sr-only">{content.field.label}</span>
        <input
          type="email"
          name={content.field.name}
          required
          autoComplete="email"
          placeholder={content.field.placeholder}
          onInput={() => failed && reset()}
          className={`${styles.field} block h-field w-full rounded-full backdrop-blur-glass pr-field-inset pl-field-x type-field outline-none placeholder:text-text-secondary`}
        />
      </label>
      <button
        type="submit"
        disabled={state === "loading"}
        aria-live="polite"
        className={`${styles.button} absolute inset-y-0 right-field-inset my-auto flex h-fit items-center justify-center overflow-hidden rounded-full px-submit-x py-submit-y select-none ${
          failed ? "bg-error shadow-raised-error" : "bg-black shadow-raised"
        }`}
      >
        <span className={`relative flex flex-col items-center ${state === "loading" ? "invisible" : ""}`}>
          <span className={`${styles.label} type-button text-soft`}>{label}</span>
          <span className={`${styles.label} ${styles.copy} absolute type-button text-soft`} aria-hidden="true">
            {label}
          </span>
        </span>
        {state === "loading" && (
          <span className={`${styles.spinner} absolute inset-0 m-auto size-spinner`} role="status" aria-label={content.button.loading} />
        )}
      </button>
    </form>
  );
}
