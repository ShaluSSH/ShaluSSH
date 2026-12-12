import { motion } from "motion/react";
import { ShieldCheck, Terminal, Zap } from "lucide-react";
import { APP_VERSION } from "@/lib/app-version";
import { CreditsLine, ShaluSocialLinks } from "@/components/shalussh-about";

const HIGHLIGHTS = [
  {
    icon: Terminal,
    title: "Multi-Pane SSH & Snippets",
    accent: "text-sky-400 bg-sky-400/15 border-sky-400/30",
  },
  {
    icon: Zap,
    title: "Instant SFTP & Port Tunnels",
    accent: "text-indigo-400 bg-indigo-400/15 border-indigo-400/30",
  },
  {
    icon: ShieldCheck,
    title: "Zero-Trust Encrypted Vault",
    accent: "text-emerald-400 bg-emerald-400/15 border-emerald-400/30",
  },
] as const;

/** The left half of the sign-in screen: aurora hero canvas, logo emblem, highlights, links. */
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
    <motion.div
      initial={{ opacity: 0, x: -18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative hidden w-[46%] max-w-[580px] shrink-0 select-none flex-col justify-between overflow-hidden border-r border-border bg-sidebar/85 p-10 backdrop-blur-2xl lg:flex"
    >
      <img
        src="./aurora-backdrop.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full object-cover opacity-55 mix-blend-screen"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, rgba(8, 13, 28, 0.72) 0%, rgba(11, 17, 33, 0.45) 45%, rgba(8, 13, 26, 0.90) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full blur-3xl opacity-30"
        style={{ background: "var(--accent-brand)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 size-80 rounded-full blur-3xl opacity-25"
        style={{ background: "var(--accent-secondary, #818cf8)" }}
      />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="flex size-12 items-center justify-center rounded-2xl border border-white/15 bg-white/8 p-1.5 shadow-xl ring-1 ring-accent-brand/30 backdrop-blur-md">
            <img
              src={iconSrc}
              alt=""
              className="size-9 rounded-xl object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="bg-gradient-to-r from-sky-300 via-cyan-100 to-indigo-300 bg-clip-text text-xl font-bold tracking-tight text-transparent">
              {appName}
            </span>
            <span className="text-xs text-muted-foreground">
              Modern Aurora Glass Workspace
            </span>
          </div>
        </div>
        <span className="rounded-full border border-accent-brand/40 bg-accent-brand/15 px-3 py-1 font-mono text-xs font-semibold text-accent-brand backdrop-blur-md">
          v{APP_VERSION}
        </span>
      </div>

      <div className="relative flex flex-col gap-5 max-w-[420px]">
        <h2 className="text-3xl font-bold leading-snug tracking-tight text-foreground">
          {tagline}
        </h2>
        <div className="flex flex-col gap-2.5">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.14 + idx * 0.08,
                  duration: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-background/45 px-3.5 py-2.5 backdrop-blur-md"
              >
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-xl border ${item.accent}`}
                >
                  <Icon className="size-4" />
                </span>
                <span className="text-sm font-medium text-foreground/90">
                  {item.title}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="relative flex flex-col gap-3 border-t border-white/10 pt-4">
        <ShaluSocialLinks compact />
        <CreditsLine />
      </div>
    </motion.div>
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
    <div className="flex items-center justify-between gap-3 lg:hidden">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 p-1 shadow-md ring-1 ring-accent-brand/30">
          <img
            src={iconSrc}
            alt=""
            className="size-8 rounded-lg object-contain"
          />
        </div>
        <span className="bg-gradient-to-r from-sky-300 to-indigo-300 bg-clip-text text-lg font-bold tracking-tight text-transparent">
          {appName}
        </span>
      </div>
      <span className="rounded-full border border-accent-brand/40 bg-accent-brand/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-accent-brand">
        v{APP_VERSION}
      </span>
    </div>
  );
}
