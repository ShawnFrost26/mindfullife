export const areaOfInterestOptions = [
  "Couples & Parenting",
  "Child Development & Parent Support",
  "Caregivers & Family Support",
  "Workplace Stress & Burnout",
  "Individual Wellness",
  "Not sure yet",
] as const;

export const preferredContactMethodOptions = ["Email", "Phone"] as const;

export const preferredContactTimeOptions = [
  "No preference",
  "Morning (broad preference)",
  "Afternoon (broad preference)",
  "Evening (broad preference)",
] as const;

export type AreaOfInterest = (typeof areaOfInterestOptions)[number];
export type PreferredContactMethod = (typeof preferredContactMethodOptions)[number];
export type PreferredContactTime = (typeof preferredContactTimeOptions)[number];

export interface EnquiryFormValues {
  name: string;
  email: string;
  phone: string;
  areaOfInterest: string;
  preferredContactMethod: string;
  preferredContactTime: string;
  consent: boolean;
}

export type EnquiryFormErrors = Partial<
  Record<
    "name" | "contact" | "email" | "phone" | "areaOfInterest" | "preferredContactMethod" | "consent",
    string
  >
>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_MIN = 8;
const PHONE_DIGITS_MAX = 15;

/**
 * Pure client-side validator for the minimal preview enquiry form (docs/15).
 * Intentionally excludes health history, diagnoses, symptoms, or free-text narratives.
 */
export function validateEnquiryForm(values: EnquiryFormValues): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedPhone = values.phone.trim();

  if (trimmedName.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!trimmedEmail && !trimmedPhone) {
    errors.contact = "Please provide either an email address or a phone number.";
  }

  if (trimmedEmail && !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  if (trimmedPhone) {
    const digits = trimmedPhone.replace(/\D/g, "");
    if (digits.length < PHONE_DIGITS_MIN || digits.length > PHONE_DIGITS_MAX) {
      errors.phone = "Please enter a valid phone number (8 to 15 digits).";
    }
  }

  if (!values.areaOfInterest) {
    errors.areaOfInterest = "Please select a broad area of interest.";
  }

  if (!values.preferredContactMethod) {
    errors.preferredContactMethod = "Please choose Email or Phone.";
  } else if (values.preferredContactMethod === "Email" && !trimmedEmail) {
    errors.email =
      errors.email ?? "Please enter an email address to match your preferred contact method.";
  } else if (values.preferredContactMethod === "Phone" && !trimmedPhone) {
    errors.phone =
      errors.phone ?? "Please enter a phone number to match your preferred contact method.";
  }

  if (!values.consent) {
    errors.consent =
      "Please confirm that you have read the Privacy Notice draft to test this preview form.";
  }

  return errors;
}
