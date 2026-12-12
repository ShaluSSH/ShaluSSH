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
    <div className="relative hidden w-[46%] max-w-[560px] shrink-0 select-none flex-col justify-between overflow-hidden border-r border-border bg-sidebar p-10 lg:flex">
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(circle, color-mix(in oklch, var(--border) 80%, transparent) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-accent-brand/60" />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <img src={iconSrc} alt="" className="size-9 object-contain" />
          <span className="font-mono text-lg font-bold uppercase tracking-[0.3em]">
            {appName}
          </span>
        </div>
        <span className="border border-accent-brand/30 bg-accent-brand/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-brand">
          v{APP_VERSION}
        </span>
      </div>

      <div className="relative max-w-[380px]">
        <h2 className="text-2xl font-semibold leading-tight tracking-tight">
          {tagline}
        </h2>
        <div className="mt-4 h-px w-10 bg-accent-brand" />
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
        <img src={iconSrc} alt="" className="size-7 object-contain" />
        <span className="font-mono text-sm font-bold uppercase tracking-[0.25em]">
          {appName}
        </span>
      </div>
      <span className="border border-accent-brand/30 bg-accent-brand/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-accent-brand">
        v{APP_VERSION}
      </span>
    </div>
  );
}
