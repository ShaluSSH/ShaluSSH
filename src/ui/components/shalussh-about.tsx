import { useState } from "react";
import {
  ExternalLink,
  Github,
  Globe,
  Heart,
  Instagram,
  MessageCircle,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/dialog";
import { APP_VERSION } from "@/lib/app-version";
import { cn } from "@/lib/utils";

export const SHALUSSH_SOCIALS = [
  {
    id: "github",
    label: "GitHub",
    handle: "github.com/ShaluSSH",
    href: "https://github.com/ShaluSSH",
    icon: Github,
  },
  {
    id: "discord",
    label: "Discord",
    handle: "discord.gg/wzzSZ5EXM9",
    href: "https://discord.gg/wzzSZ5EXM9",
    icon: MessageCircle,
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@m4ngo.in",
    href: "https://www.instagram.com/m4ngo.in/",
    icon: Instagram,
  },
  {
    id: "portfolio",
    label: "Portfolio",
    handle: "m4ngo.in",
    href: "https://m4ngo.in",
    icon: Globe,
  },
] as const;

/**
 * Credits line with a subtle hidden reveal for the creator's real name.
 * Hovering, focusing, or clicking "Mango" unveils "aka Rudraksh".
 */
export function CreditsLine({ className }: { className?: string }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground",
        className,
      )}
      data-creator="aka Rudraksh"
    >
      <span>Made with</span>
      <Heart
        className="size-3 fill-accent-brand text-accent-brand shrink-0"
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
            "inline-block overflow-hidden whitespace-nowrap text-[10px] font-normal text-accent-brand/90 transition-all duration-200",
            revealed
              ? "max-w-[100px] opacity-100"
              : "max-w-0 opacity-0 group-hover:max-w-[100px] group-hover:opacity-100 group-focus-visible:max-w-[100px] group-focus-visible:opacity-100",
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
        compact ? "flex flex-wrap items-center gap-1.5" : "grid grid-cols-2 gap-2",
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
              "group flex items-center gap-2 border border-border/80 bg-background/60 transition-colors hover:border-accent-brand/60 hover:bg-accent-brand/10 hover:text-foreground",
              compact
                ? "px-2 py-1 text-[11px] text-muted-foreground"
                : "justify-between px-2.5 py-2 text-xs text-foreground",
            )}
          >
            <span className="flex min-w-0 items-center gap-2">
              <Icon className="size-3.5 shrink-0 text-accent-brand" />
              <span className="truncate font-medium">
                {compact ? item.label : item.label}
              </span>
            </span>
            {!compact && (
              <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                <span className="hidden sm:inline truncate max-w-[110px]">
                  {item.handle}
                </span>
                <ExternalLink className="size-3 shrink-0 opacity-60 group-hover:opacity-100" />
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
      <DialogContent className="sm:max-w-md border border-border bg-card p-5">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <img
              src="./icon.svg"
              alt="ShaluSSH Logo"
              className="size-11 shrink-0"
            />
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <DialogTitle className="text-base font-bold tracking-wide">
                  ShaluSSH
                </DialogTitle>
                <span className="border border-accent-brand/40 bg-accent-brand/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-accent-brand">
                  v{APP_VERSION}
                </span>
              </div>
              <DialogDescription className="text-xs text-muted-foreground">
                Modern dark desktop SSH terminal &amp; server workspace
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="flex flex-col gap-3 pt-1">
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Connect
            </span>
            <ShaluSocialLinks />
          </div>

          <div className="border-t border-border pt-3 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Credits
            </span>
            <CreditsLine />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
