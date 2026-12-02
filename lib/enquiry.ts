import { company } from "@/data/company";

export interface EnquiryValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  industry: string;
  quantity: string;
  location: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

const oneLine = (s: string): string => s.replace(/[\r\n]+/g, " ").trim();

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const phonePattern = /^\+?[0-9()\s-]{7,20}$/;

export const messageMaxLength = 1500;

/**
 * Validates enquiry values. Returns an object with one message per invalid
 * field; an empty object means the values are acceptable.
 */
export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};

  const name = values.name.trim();
  if (name.length < 2) {
    errors.name = "Enter your full name (at least 2 characters).";
  } else if (name.length > 100) {
    errors.name = "Enter a name of 100 characters or fewer.";
  }

  if (values.company.trim().length > 120) {
    errors.company = "Company name must be 120 characters or fewer.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Enter your business email address.";
  } else if (!emailPattern.test(email) || email.length > 120) {
    errors.email = "Enter a valid email address, for example name@company.com.";
  }

  const phone = values.phone.trim();
  if (phone && !phonePattern.test(phone)) {
    errors.phone = "Enter a valid phone number, or leave this field empty.";
  }

  if (values.quantity.trim().length > 80) {
    errors.quantity = "Quantity must be 80 characters or fewer.";
  }

  if (values.location.trim().length > 120) {
    errors.location = "Delivery location must be 120 characters or fewer.";
  }

  const message = values.message.trim();
  if (message.length < 10) {
    errors.message = "Tell us a little more about your requirements (at least 10 characters).";
  } else if (message.length > messageMaxLength) {
    errors.message = `Your message must be ${messageMaxLength} characters or fewer.`;
  }

  return errors;
}

/** Plain-text rendering of the enquiry (used for clipboard copying). */
export function buildEnquiryText(values: EnquiryValues): string {
  const rows: Array<[string, string]> = [
    ["Name", oneLine(values.name)],
    ["Company", oneLine(values.company)],
    ["Business email", oneLine(values.email)],
    ["Phone", oneLine(values.phone)],
    ["Product of interest", oneLine(values.product)],
    ["Industry", oneLine(values.industry)],
    ["Required quantity", oneLine(values.quantity)],
    ["Delivery location", oneLine(values.location)],
  ];

  return (
    "Hello Black Stone Trading team,\n\n" +
    rows
      .filter(([, value]) => value)
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n") +
    "\n\nRequirements:\n" +
    values.message.replace(/\r?\n/g, "\n").trim() +
    "\n\n(Prepared via the website enquiry form.)"
  );
}

/**
 * Builds a `mailto:` link containing the enquiry as a prepared email draft.
 * Single-line fields have CR/LF stripped so the subject header stays intact.
 * The visitor's address is never placed in to/cc/bcc — the recipient is the
 * company inbox only.
 */
export function buildMailto(values: EnquiryValues): string {
  const productPart =
    values.product && values.product !== "Other / Not sure"
      ? ` – ${oneLine(values.product)}`
      : "";
  const subject =
    `Supply enquiry${productPart} – ${oneLine(values.name)}`.slice(0, 150);

  const body = buildEnquiryText(values).replace(/\r?\n/g, "\r\n");

  return `mailto:${company.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

/**
 * Builds a `wa.me` link containing the enquiry as a pre-filled WhatsApp
 * message. The `wa.me` short-link opens the WhatsApp app on iOS and Android,
 * and WhatsApp Web on desktop browsers — so it works on every device.
 * The number is in international format without `+`, spaces or dashes.
 */
export function buildWhatsAppUrl(values: EnquiryValues): string {
  const text = buildEnquiryText(values);
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
