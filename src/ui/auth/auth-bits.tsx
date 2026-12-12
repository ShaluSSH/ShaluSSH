import { APP_VERSION } from "@/lib/app-version";
import { CreditsLine, ShaluSocialLinks } from "@/components/shalussh-about";

/** The left half of the sign-in screen: brand mark, tagline, a rule. */
export function BrandPanel({
  logo,
  appName,
  tagline,
}: {
  logo?: string | null;
  appName: string;
  tagline: string;
}) {
  const iconSrc = logo || "./icon.svg";
  return (
    <div className="relative hidden w-[46%] max-w-[560px] shrink-0 select-none flex-col justify-between overflow-hidden border-r border-border bg-sidebar/80 p-10 backdrop-blur-xl lg:flex">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle, color-mix(in oklch, var(--border) 90%, transparent) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full blur-3xl opacity-25"
        style={{ background: "var(--accent-brand)" }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-accent-brand/50" />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <img
            src={iconSrc}
            alt=""
            className="size-10 rounded-xl object-contain shadow-md"
          />
          <span className="text-lg font-bold tracking-wide">{appName}</span>
        </div>
        <span className="rounded-full border border-accent-brand/35 bg-accent-brand/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent-brand">
          v{APP_VERSION}
        </span>
      </div>

      <div className="relative max-w-[380px]">
        <h2 className="text-2xl font-semibold leading-tight tracking-tight">
          {tagline}
        </h2>
        <div className="mt-4 h-0.5 w-12 rounded-full bg-accent-brand/80" />
      </div>

      <div className="relative flex flex-col gap-3 border-t border-border/70 pt-4">
        <ShaluSocialLinks compact />
        <CreditsLine />
      </div>
    </div>
  );
}

/** The brand line shown above the form when the brand panel is hidden. */
export function CompactBrand({
  logo,
  appName,
}: {
  logo?: string | null;
  appName: string;
}) {
  const iconSrc = logo || "./icon.svg";
  return (
    <div className="flex items-center justify-between gap-2.5 lg:hidden">
      <div className="flex items-center gap-2.5">
        <img
          src={iconSrc}
          alt=""
          className="size-8 rounded-lg object-contain shadow-sm"
        />
        <span className="text-sm font-bold tracking-wide">{appName}</span>
      </div>
      <span className="rounded-full border border-accent-brand/35 bg-accent-brand/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-brand">
        v{APP_VERSION}
      </span>
    </div>
  );
}
