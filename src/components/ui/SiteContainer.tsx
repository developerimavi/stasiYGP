import { cn } from "@/lib/utils";

/**
 * Public-site content width. Matches the padding and 1240px column of the
 * full-bleed sections, so header, page content and footer share one edge.
 */
export function SiteContainer({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[calc(1240px+7rem)] px-6 sm:px-10 lg:px-14",
        className
      )}
    >
      {children}
    </div>
  );
}
