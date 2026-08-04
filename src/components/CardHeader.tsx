import type { LucideIcon } from "lucide-react";

export default function CardHeader({
  icon: Icon,
  title,
  subtitle,
  action,
}: {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-violet/10 text-accent-violet">
          <Icon size={17} />
        </span>
        <div>
          <h2 className="font-display text-base font-semibold leading-none">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-xs text-muted">{subtitle}</p>
          )}
        </div>
      </div>
      {action}
    </div>
  );
}
