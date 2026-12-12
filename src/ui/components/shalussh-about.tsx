import { useState, type ComponentType } from "react";
import { ExternalLink, Globe, Heart } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/dialog";
import { APP_VERSION } from "@/lib/app-version";
import { cn } from "@/lib/utils";

type IconProps = { className?: string };

function GitHubBrandIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function DiscordBrandIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028M8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418m7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418" />
    </svg>
  );
}

function InstagramBrandIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const SHALUSSH_SOCIALS: readonly {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: ComponentType<IconProps>;
}[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "github.com/ShaluSSH",
    href: "https://github.com/ShaluSSH",
    icon: GitHubBrandIcon,
  },
  {
    id: "discord",
    label: "Discord",
    handle: "discord.gg/wzzSZ5EXM9",
    href: "https://discord.gg/wzzSZ5EXM9",
    icon: DiscordBrandIcon,
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@m4ngo.in",
    href: "https://www.instagram.com/m4ngo.in/",
    icon: InstagramBrandIcon,
  },
  {
    id: "portfolio",
    label: "Portfolio",
    handle: "m4ngo.in",
    href: "https://m4ngo.in",
    icon: Globe,
  },
];

/**
 * Credits line with a subtle hidden reveal for the creator's real name.
 * Hovering, focusing, or clicking "Mango" unveils "aka Rudraksh".
 */
export function CreditsLine({ className }: { className?: string }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground",
        className,
      )}
      data-creator="aka Rudraksh"
    >
      <span>Made with</span>
      <Heart
        className="size-3.5 fill-accent-brand text-accent-brand shrink-0"
        aria-label="Love"
      />
      <span>by</span>
      <button
        type="button"
        onClick={() => setRevealed((prev) => !prev)}
        title="aka Rudraksh"
        aria-label="Mango (aka Rudraksh)"
        className="group inline-flex items-center gap-1 font-semibold text-foreground transition-colors hover:text-accent-brand focus-visible:text-accent-brand cursor-pointer"
      >
        <span>Mango</span>
        <span
          className={cn(
            "inline-block overflow-hidden whitespace-nowrap text-xs font-normal text-accent-brand/90 transition-all duration-200",
            revealed
              ? "max-w-[120px] opacity-100"
              : "max-w-0 opacity-0 group-hover:max-w-[120px] group-hover:opacity-100 group-focus-visible:max-w-[120px] group-focus-visible:opacity-100",
          )}
        >
          aka Rudraksh
        </span>
      </button>
    </div>
  );
}

export function ShaluSocialLinks({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        compact
          ? "flex flex-wrap items-center gap-1.5"
          : "grid grid-cols-2 gap-2",
        className,
      )}
    >
      {SHALUSSH_SOCIALS.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            title={`${item.label} — ${item.handle}`}
            className={cn(
              "group flex items-center gap-2.5 rounded-xl border border-border bg-background/55 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-brand/60 hover:bg-accent-brand/12 hover:text-foreground",
              compact
                ? "rounded-xl px-3 py-1.5 text-xs text-muted-foreground"
                : "justify-between px-3.5 py-2.5 text-sm text-foreground",
            )}
          >
            <span className="flex min-w-0 items-center gap-2">
              <Icon className="size-4 shrink-0 text-accent-brand" />
              <span className="truncate font-medium">{item.label}</span>
            </span>
            {!compact && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <span className="hidden sm:inline truncate max-w-[110px]">
                  {item.handle}
                </span>
                <ExternalLink className="size-3.5 shrink-0 opacity-60 group-hover:opacity-100" />
              </span>
            )}
          </a>
        );
      })}
    </div>
  );
}

export function AboutShaluDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md overflow-hidden rounded-3xl border border-white/12 bg-card/85 p-6 backdrop-blur-2xl">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 overflow-hidden rounded-t-3xl">
          <img
            src="./aurora-backdrop.jpg"
            alt=""
            aria-hidden="true"
            className="size-full object-cover opacity-35 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-popover/95" />
        </div>
        <DialogHeader className="relative">
          <div className="flex items-center gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/8 p-1.5 shadow-xl ring-1 ring-accent-brand/30">
              <img
                src="./icon.svg"
                alt="ShaluSSH Logo"
                className="size-11 rounded-xl object-contain"
              />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <DialogTitle className="bg-gradient-to-r from-sky-300 via-cyan-100 to-indigo-300 bg-clip-text text-lg font-bold tracking-tight text-transparent">
                  ShaluSSH
                </DialogTitle>
                <span className="rounded-full border border-accent-brand/40 bg-accent-brand/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-accent-brand">
                  v{APP_VERSION}
                </span>
              </div>
              <DialogDescription className="text-sm text-muted-foreground">
                Modern aurora dark-glass SSH terminal &amp; server workspace
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="relative flex flex-col gap-3.5 pt-1">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Connect
            </span>
            <ShaluSocialLinks />
          </div>

          <div className="border-t border-border pt-3.5 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Credits
            </span>
            <CreditsLine />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
