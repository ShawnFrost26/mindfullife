import { BookOpen, Compass, HeartHandshake } from "lucide-react";
import { Container } from "@/components/container";

const trustPoints = [
  {
    title: "A warm, compassionate and accepting approach",
    description:
      "Every individual, couple and family brings their own context, values and lived experience.",
    Icon: HeartHandshake,
  },
  {
    title: "Education-informed and individually considered support",
    description:
      "Practical perspectives shaped around your circumstances rather than one-size-fits-all advice.",
    Icon: BookOpen,
  },
  {
    title: "Clear guidance on scope, suitability and referrals",
    description:
      "Transparent conversations about what online support can offer and when in-person care is more appropriate.",
    Icon: Compass,
  },
] as const;

/**
 * Three-point non-numeric trust strip (docs/05-page-home.md).
 * Deliberately avoids fabricated statistics or exaggerated claims.
 */
export function TrustStrip() {
  return (
    <section
      aria-label="Core principles"
      className="border-b border-line/80 bg-paper py-10 sm:py-12"
    >
      <Container>
        <ul className="grid gap-8 md:grid-cols-3 md:gap-10">
          {trustPoints.map(({ title, description, Icon }) => (
            <li key={title} className="flex items-start gap-4">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-mist text-primary">
                <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.65} />
              </div>
              <div>
                <h2 className="text-[0.98rem] font-semibold leading-snug tracking-[-0.005em] text-ink">
                  {title}
                </h2>
                <p className="mt-1.5 text-sm leading-[1.6] text-muted-ink">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
