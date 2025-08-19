import { cn } from "@/lib/utils";

export function Section({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn(
        "py-8 sm:py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20",
        className
      )}
      {...props}
    />
  );
}
