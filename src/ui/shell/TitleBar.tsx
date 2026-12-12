/* eslint-disable react-refresh/only-export-components */
import { useEffect, useState } from "react";
import { Info } from "lucide-react";
import { isElectron } from "@/lib/electron";
import { APP_VERSION } from "@/lib/app-version";
import { useBranding } from "@/contexts/BrandingContext";
import { AboutShaluDialog } from "@/components/shalussh-about";

/**
 * The height of the bar the desktop app draws on top of its window. The
 * Electron main process uses the same number for the window controls the
 * system draws, so both line up.
 */
export const TITLE_BAR_HEIGHT = 40;

/**
 * How far content starts below the top of the window. The bar sets the
 * variable only while it shows, so it is 0 on the web, in full screen and in
 * windows that keep the native title bar.
 */
export const TITLE_BAR_OFFSET = "var(--termix-titlebar-height, 0px)";

/** Room the macOS traffic lights take on the left. */
const MAC_TRAFFIC_LIGHTS_WIDTH = 78;
/** Room the Windows and Linux window controls take on the right. */
const OVERLAY_CONTROLS_WIDTH = 140;

type Platform = "darwin" | "win32" | "linux" | "other";

/**
 * The title bar of the desktop app. The system draws its own frame, so the
 * bar is drawn by the app instead: it takes the colors of the active theme
 * and keeps the window controls the system draws on top of it.
 */
export function TitleBar() {
  const { appName, logo } = useBranding();
  const [platform, setPlatform] = useState<Platform | null>(null);
  const [visible, setVisible] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  useEffect(() => {
    if (!isElectron()) return;
    let cancelled = false;
    const api = window.electronAPI;
    if (typeof api?.getPlatform === "function") {
      void api
        .getPlatform()
        .then((value: string) => {
          if (!cancelled) setPlatform(value as Platform);
        })
        .catch(() => {});
    } else {
      // Without the bridge, fall back to what the user agent says.
      setPlatform(/mac/i.test(navigator.userAgent) ? "darwin" : "other");
    }

    // Older builds without the visibility bridge always show the bar.
    if (typeof api?.getTitleBarVisible === "function") {
      void api
        .getTitleBarVisible()
        .then((value) => {
          if (!cancelled) setVisible(value);
        })
        .catch(() => {});
    } else {
      setVisible(true);
    }
    const unsubscribe = api?.onTitleBarVisibleChange?.(setVisible);
    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, []);

  const shown = isElectron() && platform !== null && visible;

  useEffect(() => {
    if (!shown) return;
    const root = document.documentElement;
    root.style.setProperty("--termix-titlebar-height", `${TITLE_BAR_HEIGHT}px`);
    return () => {
      root.style.removeProperty("--termix-titlebar-height");
    };
  }, [shown]);

  if (!shown) return null;

  const isMac = platform === "darwin";
  const hasOverlayControls = platform === "win32" || platform === "linux";

  return (
    <>
      <div
        className="termix-titlebar fixed inset-x-0 top-0 z-[70] flex items-center bg-sidebar/85 backdrop-blur-xl border-b border-border/80 px-3"
        style={{ height: TITLE_BAR_HEIGHT }}
      >
        {isMac && (
          <div
            className="shrink-0"
            style={{ width: MAC_TRAFFIC_LIGHTS_WIDTH }}
            aria-hidden="true"
          />
        )}

        <div className="relative z-10 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setAboutOpen(true)}
            title={`About ${appName} v${APP_VERSION}`}
            aria-label={`About ${appName} v${APP_VERSION}`}
            className="group flex items-center gap-2 rounded-full border border-border/80 bg-background/55 py-1 pl-1.5 pr-3 backdrop-blur-md transition-all duration-200 hover:border-accent-brand/55 hover:bg-accent-brand/12 hover:shadow-sm active:scale-[0.98] cursor-pointer"
          >
            <span className="flex size-6 items-center justify-center rounded-full bg-gradient-to-br from-sky-400/20 via-indigo-400/15 to-teal-400/20 ring-1 ring-white/15">
              <img
                src={logo || "./icon.svg"}
                alt=""
                className="size-4.5 shrink-0 rounded-full object-contain"
              />
            </span>
            <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-indigo-300 bg-clip-text text-sm font-bold tracking-tight text-transparent">
              {appName}
            </span>
            <span className="rounded-full bg-accent-brand/15 px-2 py-0.5 font-mono text-xs font-semibold text-accent-brand">
              v{APP_VERSION}
            </span>
            <Info className="size-3.5 text-muted-foreground transition-colors group-hover:text-accent-brand" />
          </button>
        </div>

        <div className="flex-1" />

        {hasOverlayControls && (
          <div
            className="shrink-0"
            style={{ width: OVERLAY_CONTROLS_WIDTH }}
            aria-hidden="true"
          />
        )}
      </div>
      <AboutShaluDialog open={aboutOpen} onOpenChange={setAboutOpen} />
    </>
  );
}

/**
 * Keeps the window controls the system draws in the colors of the theme.
 * Only Windows and Linux draw them, macOS keeps its own traffic lights.
 *
 * The theme is a class on the root element, so the colors are read from the
 * style sheet whenever it changes.
 */
export function useTitleBarOverlayColors() {
  useEffect(() => {
    if (!isElectron()) return;
    const api = window.electronAPI;
    if (typeof api?.setTitleBarOverlay !== "function") return;

    const send = () => {
      // Computed colors always come back as rgb(), whatever format the
      // theme uses (hex, oklch, ...).
      const styles = getComputedStyle(document.body);
      const color =
        toHexColor(sidebarColor()) || toHexColor(styles.backgroundColor);
      if (!color) return;
      api.setTitleBarOverlay({
        color,
        symbolColor: toHexColor(styles.color) || "#e6e6ea",
      });
    };

    send();
    const observer = new MutationObserver(send);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });
    return () => observer.disconnect();
  }, []);
}

/** The sidebar color of the active theme, which the bar is drawn with. */
function sidebarColor(): string {
  return getComputedStyle(document.documentElement)
    .getPropertyValue("--sidebar")
    .trim();
}

/** Browsers keep oklch() and similar as written, so let a canvas convert. */
function canvasRgb(color: string): string {
  const context = document.createElement("canvas").getContext?.("2d");
  if (!context) return "";
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
  return a === 0 ? "" : `rgb(${r}, ${g}, ${b})`;
}

/** Turns a CSS or computed color into a hex string. */
function toHexColor(color: string): string {
  const trimmed = color.trim();
  if (!trimmed || trimmed === "transparent") return "";

  const hex = trimmed.match(/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
  if (hex) {
    const digits = hex[1].toLowerCase();
    if (digits.length === 3) {
      return `#${digits[0]}${digits[0]}${digits[1]}${digits[1]}${digits[2]}${digits[2]}`;
    }
    if (digits.length === 4) {
      if (digits[3] === "0") return "";
      return `#${digits[0]}${digits[0]}${digits[1]}${digits[1]}${digits[2]}${digits[2]}`;
    }
    if (digits.length === 8) {
      if (digits.slice(6) === "00") return "";
      return `#${digits.slice(0, 6)}`;
    }
    return `#${digits}`;
  }

  let normalized = trimmed;
  if (!/^rgba?\(/i.test(normalized)) {
    normalized = canvasRgb(normalized);
  }
  const match = normalized.match(
    /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/,
  );
  // A fully transparent color has nothing to show; keep the last one.
  if (!match || match[4] === "0") return "";
  const [, r, g, b] = match;
  return `#${[r, g, b].map((part) => Number(part).toString(16).padStart(2, "0")).join("")}`;
}
