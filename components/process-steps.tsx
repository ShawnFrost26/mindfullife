import { cn } from "@/lib/utils";

export interface ProcessStepItem {
  title: string;
  description?: string;
}

interface ProcessStepsProps {
  steps: ProcessStepItem[];
  columns?: 1 | 2 | 3 | 5;
  className?: string;
}

export function ProcessSteps({
  steps,
  columns = 1,
  className,
}: ProcessStepsProps) {
  return (
    <ol
      className={cn(
        "grid gap-5",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "md:grid-cols-3",
        columns === 5 && "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
        className,
      )}
    >
      {steps.map((step, index) => (
        <li
          key={step.title}
          className={cn(
            "flex gap-4 rounded-[18px] border border-line bg-paper p-5 sm:p-6",
            columns === 5 && "xl:flex-col xl:gap-3",
          )}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist font-display text-base text-primary">
            {index + 1}
          </span>
          <div className="min-w-0">
            <h3 className="text-[0.98rem] font-semibold leading-snug text-ink">
              {step.title}
            </h3>
            {step.description ? (
              <p className="mt-1.5 text-sm leading-[1.65] text-muted-ink">
                {step.description}
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
