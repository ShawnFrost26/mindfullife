import Link from "next/link";
import { LegalPageLayout, type LegalSection } from "@/components/legal-page-layout";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Health & Service Disclaimer (Draft) | Mindful Life with Dr Sumona",
  description:
    "Draft health and service disclaimer outlining educational intent, service boundaries, online limitations and emergency pathways.",
  path: "/disclaimer",
  noIndex: true,
});

const sections: LegalSection[] = [
  {
    id: "general-education",
    title: "1. General educational information only",
    content: (
      <p>
        Information on this website is provided for general educational and
        informational purposes. It is not a diagnosis, individual medical
        advice, psychological assessment, or treatment plan. Reading an article
        or submitting an enquiry does not establish a professional relationship.
      </p>
    ),
  },
  {
    id: "service-scope",
    title: "2. Scope of services",
    content: (
      <p>
        The type and scope of any service will be explained before it begins.
        Coaching, psychoeducation, counselling, wellness education and medical
        consultation are different forms of support and must not be treated as
        interchangeable.
      </p>
    ),
    pendingApproval:
      "Confirm exact launch offerings, public designation, and any applicable registration details for regulated services.",
  },
  {
    id: "online-limitations",
    title: "3. Limitations of online sessions",
    content: (
      <p>
        Online support may not be appropriate for every concern. Limitations can
        include reduced ability to conduct physical examination or formal
        observation, technology disruptions, and privacy considerations at the
        participant&apos;s location. Online sessions may need to be paused or
        replaced by in-person assessment or specialist care.
      </p>
    ),
  },
  {
    id: "no-emergency-response",
    title: "4. No emergency response",
    content: (
      <p>
        This website and its enquiry form are not monitored for emergencies. If
        you or someone else is in immediate danger, contact local emergency
        services or go to the nearest emergency department. In India, call{" "}
        <a
          href={siteConfig.emergency.immediate.href}
          className="font-semibold text-primary underline underline-offset-4"
        >
          {siteConfig.emergency.immediate.number}
        </a>{" "}
        for an immediate emergency. For mental health support, contact
        Tele-MANAS at{" "}
        <a
          href={siteConfig.emergency.teleManas.href}
          className="font-semibold text-primary underline underline-offset-4"
        >
          {siteConfig.emergency.teleManas.number}
        </a>{" "}
        (not a replacement for emergency services in immediate danger). See the{" "}
        <Link
          href="/emergency-support"
          className="font-medium text-primary underline underline-offset-4"
        >
          Emergency Support page
        </Link>
        .
      </p>
    ),
  },
  {
    id: "referrals",
    title: "5. Appropriate referrals",
    content: (
      <p>
        Where concerns require diagnosis, medication review, developmental
        evaluation, acute risk management, safeguarding or in-person clinical
        care, a referral to an appropriately qualified professional or local
        emergency service may be necessary.
      </p>
    ),
  },
  {
    id: "no-guarantees",
    title: "6. No guarantee of outcomes",
    content: (
      <p>
        Individual circumstances vary widely. Mindful Life makes no guarantees
        regarding relationship compatibility, reconciliation, behavioural
        change, workplace outcomes, or specific health or well-being results.
      </p>
    ),
  },
];

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      title="Health & Service Disclaimer (Draft)"
      description="Plain-language disclaimer outlining educational intent, service boundaries, online limitations and emergency pathways—pending client and legal review."
      breadcrumbLabel="Disclaimer (Draft)"
      sections={sections}
      reviewItems={[
        "Verify exact scope and regulatory wording for each offered service.",
        "Confirm official emergency helpline numbers remain current on launch date.",
        "Obtain final clinical and legal sign-off before removing draft notices.",
      ]}
    />
  );
}
