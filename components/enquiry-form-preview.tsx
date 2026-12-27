"use client";

import { AlertCircle, Eye } from "lucide-react";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { Button } from "@/components/button";
import { Notice } from "@/components/notice";
import {
  areaOfInterestOptions,
  preferredContactMethodOptions,
  preferredContactTimeOptions,
  validateEnquiryForm,
  type EnquiryFormErrors,
  type EnquiryFormValues,
} from "@/lib/validation";
import { cn } from "@/lib/utils";

const INITIAL_VALUES: EnquiryFormValues = {
  name: "",
  email: "",
  phone: "",
  areaOfInterest: "",
  preferredContactMethod: "Email",
  preferredContactTime: "No preference",
  consent: false,
};

/**
 * Preview-only minimal enquiry form (docs/15 & docs/20).
 *
 * Strictly zero transmission, zero localStorage/sessionStorage/cookie writes,
 * and zero console logging of submitted values.
 * Never add diagnosis, symptoms, medication, child details, or free-text narrative fields.
 */
export function EnquiryFormPreview() {
  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [previewSubmitted, setPreviewSubmitted] = useState(false);

  const formId = useId();
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const statusBannerRef = useRef<HTMLDivElement>(null);
  const errorSummaryId = `${formId}-error-summary`;
  const nameId = `${formId}-name`;
  const emailId = `${formId}-email`;
  const phoneId = `${formId}-phone`;
  const areaId = `${formId}-area`;
  const timeId = `${formId}-time`;
  const consentId = `${formId}-consent`;
  const contactHintId = `${formId}-contact-hint`;

  function updateField<K extends keyof EnquiryFormValues>(
    field: K,
    value: EnquiryFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setPreviewSubmitted(false);
    setErrors((prev) => {
      if (!prev[field as keyof EnquiryFormErrors] && !prev.contact) return prev;
      const next = { ...prev };
      delete next[field as keyof EnquiryFormErrors];
      if (field === "email" || field === "phone") {
        delete next.contact;
      }
      return next;
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateEnquiryForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreviewSubmitted(false);
      window.requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    // Preview only: do NOT send over network, persist locally, or log entered values.
    setErrors({});
    setPreviewSubmitted(true);
    window.requestAnimationFrame(() => {
      statusBannerRef.current?.focus();
    });
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setErrors({});
    setPreviewSubmitted(false);
  }

  const errorList = Object.values(errors).filter((msg): msg is string => Boolean(msg));

  const inputBase =
    "min-h-12 w-full rounded-[12px] border bg-ivory px-4 py-2.5 text-[0.95rem] text-ink transition-colors placeholder:text-muted-ink/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  return (
    <div className="rounded-[24px] border border-line bg-paper p-6 sm:p-8 lg:p-10 shadow-[0_1px_2px_rgba(46,38,61,0.03)]">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-mauve/55 bg-[#F9F2F6] px-3 py-1 text-xs font-medium text-[#6E3B56]">
          <Eye aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.85} />
          <span>Interactive preview — submission disabled</span>
        </span>
        <h2 className="mt-4 font-display text-[1.7rem] leading-snug text-ink sm:text-[1.95rem]">
          General enquiry form (preview)
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-ink">
          Please share only contact preferences and a broad area of interest. Do
          not enter medical history, diagnoses, detailed symptoms, or a
          child&apos;s personal details.
        </p>
      </div>

      {/* Explicit preview-only status banner after valid submit */}
      {previewSubmitted ? (
        <div
          ref={statusBannerRef}
          tabIndex={-1}
          className="mb-6 rounded-[16px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Notice
            variant="draft"
            role="status"
            title="Preview only — no message has been sent."
          >
            <p>
              Your test entries passed client-side validation. Because this is a
              frontend-only client preview, nothing was transmitted, saved in
              browser storage, or logged. Live form delivery will be activated
              only after the backend provider, retention policy and privacy notice
              are approved.
            </p>
            <div className="mt-3">
              <Button variant="secondary" size="md" onClick={handleReset}>
                Clear preview form
              </Button>
            </div>
          </Notice>
        </div>
      ) : null}

      {/* Accessible validation error summary */}
      {errorList.length > 0 ? (
        <div
          ref={errorSummaryRef}
          id={errorSummaryId}
          tabIndex={-1}
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-[16px] border border-[#9C4A3A]/50 bg-[#FCF2F0] px-5 py-4 text-sm text-[#6D281C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C3728]"
        >
          <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#8C3728]" />
          <div>
            <p className="font-semibold">Please check the following fields:</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-4">
              {errorList.map((msg) => (
                <li key={msg}>{msg}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Name */}
        <div>
          <label
            htmlFor={nameId}
            className="mb-2 block text-sm font-medium text-ink"
          >
            Name <span className="text-[#8C3728]" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <input
            id={nameId}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${nameId}-error` : undefined}
            className={cn(
              inputBase,
              errors.name ? "border-[#9C4A3A]" : "border-line hover:border-lavender/70",
            )}
          />
          {errors.name ? (
            <p id={`${nameId}-error`} className="mt-1.5 text-xs font-medium text-[#8C3728]">
              {errors.name}
            </p>
          ) : null}
        </div>

        {/* Email OR Phone (at least one required) */}
        <fieldset className="space-y-4">
          <legend className="text-sm font-medium text-ink">
            Contact details{" "}
            <span className="font-normal text-muted-ink">
              (provide email or phone, or both)
            </span>
          </legend>
          <p id={contactHintId} className="-mt-2 text-xs text-muted-ink">
            At least one contact detail matching your preferred contact method is
            required.
          </p>

          {errors.contact ? (
            <p className="text-xs font-medium text-[#8C3728]">{errors.contact}</p>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={emailId}
                className="mb-1.5 block text-xs font-medium text-ink"
              >
                Email address
              </label>
              <input
                id={emailId}
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => updateField("email", e.target.value)}
                aria-invalid={Boolean(errors.email || errors.contact)}
                aria-describedby={
                  errors.email ? `${emailId}-error` : contactHintId
                }
                placeholder="name@example.com"
                className={cn(
                  inputBase,
                  errors.email || errors.contact
                    ? "border-[#9C4A3A]"
                    : "border-line hover:border-lavender/70",
                )}
              />
              {errors.email ? (
                <p id={`${emailId}-error`} className="mt-1.5 text-xs font-medium text-[#8C3728]">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor={phoneId}
                className="mb-1.5 block text-xs font-medium text-ink"
              >
                Phone number
              </label>
              <input
                id={phoneId}
                name="phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                aria-invalid={Boolean(errors.phone || errors.contact)}
                aria-describedby={
                  errors.phone ? `${phoneId}-error` : contactHintId
                }
                placeholder="Include country code if preferred"
                className={cn(
                  inputBase,
                  errors.phone || errors.contact
                    ? "border-[#9C4A3A]"
                    : "border-line hover:border-lavender/70",
                )}
              />
              {errors.phone ? (
                <p id={`${phoneId}-error`} className="mt-1.5 text-xs font-medium text-[#8C3728]">
                  {errors.phone}
                </p>
              ) : null}
            </div>
          </div>
        </fieldset>

        {/* Broad Area of Interest */}
        <div>
          <label
            htmlFor={areaId}
            className="mb-2 block text-sm font-medium text-ink"
          >
            Broad area of interest{" "}
            <span className="text-[#8C3728]" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <select
            id={areaId}
            name="areaOfInterest"
            required
            value={values.areaOfInterest}
            onChange={(e) => updateField("areaOfInterest", e.target.value)}
            aria-invalid={Boolean(errors.areaOfInterest)}
            aria-describedby={errors.areaOfInterest ? `${areaId}-error` : undefined}
            className={cn(
              inputBase,
              errors.areaOfInterest
                ? "border-[#9C4A3A]"
                : "border-line hover:border-lavender/70",
            )}
          >
            <option value="">Select an area...</option>
            {areaOfInterestOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.areaOfInterest ? (
            <p id={`${areaId}-error`} className="mt-1.5 text-xs font-medium text-[#8C3728]">
              {errors.areaOfInterest}
            </p>
          ) : null}
        </div>

        {/* Preferred Contact Method & Time */}
        <div className="grid gap-6 sm:grid-cols-2">
          <fieldset>
            <legend className="mb-2 text-sm font-medium text-ink">
              Preferred contact method
            </legend>
            <div className="flex flex-wrap gap-3">
              {preferredContactMethodOptions.map((method) => {
                const checked = values.preferredContactMethod === method;
                return (
                  <label
                    key={method}
                    className={cn(
                      "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[12px] border px-4 py-2 text-sm font-medium transition-colors",
                      "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
                      checked
                        ? "border-primary bg-mist text-ink"
                        : "border-line bg-ivory text-muted-ink hover:border-lavender/70",
                    )}
                  >
                    <input
                      type="radio"
                      name="preferredContactMethod"
                      value={method}
                      checked={checked}
                      onChange={() => updateField("preferredContactMethod", method)}
                      className="h-4 w-4 accent-[#5B4B75]"
                    />
                    <span>{method}</span>
                  </label>
                );
              })}
            </div>
            <p className="mt-1.5 text-xs text-muted-ink">
              WhatsApp is omitted until approved and configured.
            </p>
          </fieldset>

          <div>
            <label
              htmlFor={timeId}
              className="mb-2 block text-sm font-medium text-ink"
            >
              Preferred time to contact{" "}
              <span className="font-normal text-muted-ink">(optional)</span>
            </label>
            <select
              id={timeId}
              name="preferredContactTime"
              value={values.preferredContactTime}
              onChange={(e) => updateField("preferredContactTime", e.target.value)}
              className={cn(inputBase, "border-line hover:border-lavender/70")}
            >
              {preferredContactTimeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Consent Checkbox */}
        <div>
          <label
            htmlFor={consentId}
            className={cn(
              "flex cursor-pointer items-start gap-3 rounded-[14px] border p-4 text-sm leading-relaxed transition-colors",
              errors.consent ? "border-[#9C4A3A] bg-[#FCF2F0]/45" : "border-line bg-ivory",
            )}
          >
            <input
              id={consentId}
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={(e) => updateField("consent", e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? `${consentId}-error` : undefined}
              className="mt-1 h-4 w-4 shrink-0 rounded accent-[#5B4B75]"
            />
            <span className="text-ink/90">
              I have read the{" "}
              <Link
                href="/privacy"
                className="font-medium text-primary underline underline-offset-4 hover:text-ink"
              >
                Privacy Notice
              </Link>{" "}
              (draft) and understand this form is a non-sending preview only.
            </span>
          </label>
          {errors.consent ? (
            <p id={`${consentId}-error`} className="mt-1.5 text-xs font-medium text-[#8C3728]">
              {errors.consent}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 border-t border-line/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <Button type="submit" variant="primary" size="lg">
            Test Preview Submission
          </Button>
          <p className="text-xs text-muted-ink">
            Demo mode: nothing is sent or stored.
          </p>
        </div>
      </form>
    </div>
  );
}
