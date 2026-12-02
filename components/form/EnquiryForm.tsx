"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  SelectField,
  TextField,
  TextareaField,
  type SelectOption,
} from "@/components/form/fields";
import { company } from "@/data/company";
import { products } from "@/data/products";
import { allIndustries } from "@/data/industries";
import {
  buildEnquiryText,
  buildWhatsAppUrl,
  messageMaxLength,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryValues,
} from "@/lib/enquiry";
import Link from "next/link";
import { CountryPhoneGroup } from "@/components/cards/CountryPhoneGroup";

const OTHER_PRODUCT = "Other / Not sure";
const OTHER_INDUSTRY = "Other";

const productOptions: SelectOption[] = [
  ...products.map((product) => ({ value: product.name, label: product.name })),
  { value: OTHER_PRODUCT, label: OTHER_PRODUCT },
];

const industryOptions: SelectOption[] = [
  ...allIndustries.map((industry) => ({ value: industry.name, label: industry.name })),
  { value: OTHER_INDUSTRY, label: OTHER_INDUSTRY },
];

const emptyValues: EnquiryValues = {
  name: "",
  company: "",
  email: "",
  phone: "",
  product: "",
  industry: "",
  quantity: "",
  location: "",
  message: "",
};

/**
 * Business enquiry form. Client-side validation only; a valid submission
 * opens WhatsApp (app on mobile, WhatsApp Web on desktop) with a pre-filled
 * enquiry message addressed to the company's WhatsApp line. Nothing is
 * stored, transmitted or logged by the site, and the UI never claims that a
 * message has been delivered.
 */
export function EnquiryForm() {
  const searchParams = useSearchParams();

  const [values, setValues] = useState<EnquiryValues>(() => {
    const productSlug = searchParams.get("product");
    const industrySlug = searchParams.get("industry");
    return {
      ...emptyValues,
      product: products.find((product) => product.slug === productSlug)?.name ?? "",
      industry: allIndustries.find((industry) => industry.slug === industrySlug)?.name ?? "",
    };
  });

  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "ok" | "fail">("idle");

  const update =
    (key: keyof EnquiryValues) =>
    (value: string): void => {
      const next: EnquiryValues = { ...values, [key]: value };
      setValues(next);
      if (submitted) setErrors(validateEnquiry(next));
    };

  const revalidate = (): void => {
    if (submitted) setErrors(validateEnquiry(values));
  };

  /**
   * Opens WhatsApp in a new tab (the submit click is a user gesture, so this
   * is allowed on iOS, Android and desktop). If a browser blocks the new tab,
   * fall back to navigating this one — WhatsApp still opens either way.
   */
  const openWhatsApp = (url: string): void => {
    const newTab = window.open(url, "_blank");
    if (!newTab) {
      window.location.href = url;
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setSubmitted(true);

    const found = validateEnquiry(values);
    setErrors(found);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const url = buildWhatsAppUrl(values);
    setWhatsappUrl(url);
    setCopyState("idle");
    openWhatsApp(url);
  };

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(buildEnquiryText(values));
      setCopyState("ok");
    } catch {
      setCopyState("fail");
    }
  };

  return (
    <div>
      <form noValidate onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="name"
          label="Full name"
          required
          value={values.name}
          onValueChange={update("name")}
          onBlur={revalidate}
          autoComplete="name"
          error={errors.name}
        />
        <TextField
          id="company"
          label="Company name"
          value={values.company}
          onValueChange={update("company")}
          onBlur={revalidate}
          autoComplete="organization"
          error={errors.company}
        />
        <TextField
          id="email"
          label="Business email"
          required
          type="email"
          inputMode="email"
          value={values.email}
          onValueChange={update("email")}
          onBlur={revalidate}
          autoComplete="email"
          placeholder="name@company.com"
          error={errors.email}
        />
        <TextField
          id="phone"
          label="Phone number"
          type="tel"
          inputMode="tel"
          value={values.phone}
          onValueChange={update("phone")}
          onBlur={revalidate}
          autoComplete="tel"
          hint="Optional — include country code"
          error={errors.phone}
        />
        <SelectField
          id="product"
          label="Product of interest"
          value={values.product}
          onValueChange={update("product")}
          onBlur={revalidate}
          options={productOptions}
          placeholder="Select a product"
          error={errors.product}
        />
        <SelectField
          id="industry"
          label="Industry"
          value={values.industry}
          onValueChange={update("industry")}
          onBlur={revalidate}
          options={industryOptions}
          placeholder="Select an industry"
          error={errors.industry}
        />
        <TextField
          id="quantity"
          label="Required quantity"
          value={values.quantity}
          onValueChange={update("quantity")}
          onBlur={revalidate}
          hint="Any unit you prefer"
          error={errors.quantity}
        />
        <TextField
          id="location"
          label="Delivery location"
          value={values.location}
          onValueChange={update("location")}
          onBlur={revalidate}
          autoComplete="address-level2"
          error={errors.location}
        />

        <div className="sm:col-span-2">
          <TextareaField
            id="message"
            label="Requirements / message"
            required
            value={values.message}
            onValueChange={update("message")}
            onBlur={revalidate}
            maxLength={messageMaxLength}
            counter={`${values.message.length} / ${messageMaxLength}`}
            placeholder="Tell us about the product, quantity and delivery requirements you have in mind."
            error={errors.message}
          />
        </div>

        <div className="sm:col-span-2">
          <p className="rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-ivory)] p-4 text-sm leading-relaxed text-[var(--color-muted)]">
            <span className="font-semibold text-[var(--color-ink)]">
              Your enquiry opens in WhatsApp, ready to send.
            </span>{" "}
            Review the message and press send to deliver it directly to our
            team.
          </p>

          <button
            type="submit"
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-gold)] px-6 text-[0.9375rem] font-semibold text-[var(--color-ink)] transition-colors duration-150 hover:bg-[var(--color-gold-hover)] sm:w-auto"
          >
            Send via WhatsApp
          </button>
        </div>
      </form>

      {whatsappUrl ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-[var(--radius-card)] border border-[var(--color-gold)] bg-[var(--color-ivory)] p-5"
        >
          <p className="text-base font-semibold text-[var(--color-ink)]">
            Your enquiry is ready in WhatsApp.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
            Review the pre-filled message and press send to deliver it to our
            team. Nothing has been sent yet.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
            If WhatsApp did not open, email us at{" "}
            <a
              href={`mailto:${company.email}`}
              className="font-semibold text-[var(--color-gold-strong)] underline underline-offset-4"
            >
              {company.email}
            </a>{" "}
            or call{" "}
            {company.allPhones.map((phone, index) => (
              <span key={phone.tel}>
                {index > 0 ? " / " : ""}
                <Link
                  href={`tel:${phone.tel}`}
                  className="font-semibold text-[var(--color-gold-strong)] underline underline-offset-4"
                >
                  {phone.display}
                </Link>
              </span>
            ))}
            .
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={whatsappUrl}
              className="inline-flex min-h-11 items-center rounded-[var(--radius-control)] bg-[var(--color-ink)] px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-charcoal)]"
            >
              Open WhatsApp
            </Link>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-11 items-center rounded-[var(--radius-control)] border-[1.5px] border-[var(--color-ink)] px-5 text-sm font-semibold text-[var(--color-ink)] transition-colors duration-150 hover:bg-[var(--color-ink)] hover:text-white"
            >
              Copy enquiry text
            </button>
          </div>

          <p className="mt-3 text-sm text-[var(--color-muted)]" aria-live="polite">
            {copyState === "ok" ? "Enquiry text copied to the clipboard." : null}
            {copyState === "fail" ? "Copy is not available in this browser" : null}
          </p>
        </div>
      ) : null}

      <div className="mt-8 border-t border-[var(--color-line)] pt-6">
        <CountryPhoneGroup groups={company.phones} className="mt-4" />
        <p className="mt-4">
          <a
            href={`mailto:${company.email}`}
            className="inline-flex min-h-11 items-center break-all text-sm font-medium text-[var(--color-gold-strong)] underline-offset-4 hover:underline"
          >
            {company.email}
          </a>
        </p>
      </div>
    </div>
  );
}

/** Suspense placeholder mirroring the form's shape to avoid layout shift. */
export function FormSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="grid gap-5 sm:grid-cols-2">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="space-y-2">
            <div className="h-4 w-28 rounded bg-[var(--color-line)]" />
            <div className="h-12 w-full rounded bg-[var(--color-ivory)]" />
          </div>
        ))}
        <div className="space-y-2 sm:col-span-2">
          <div className="h-4 w-36 rounded bg-[var(--color-line)]" />
          <div className="h-40 w-full rounded bg-[var(--color-ivory)]" />
        </div>
        <div className="h-12 w-56 rounded bg-[var(--color-line)] sm:col-span-2" />
      </div>
    </div>
  );
}
