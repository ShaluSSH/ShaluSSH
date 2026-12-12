import type {
  DashboardCardConfig,
  FontSizeId,
  UiFontId,
} from "@/types/ui-types";

export const DASHBOARD_CARDS: DashboardCardConfig[] = [
  {
    id: "stats_bar",
    label: "Status Bar",
    description: "Version, uptime, database health, hosts online",
    defaultEnabled: true,
  },
  {
    id: "counters_bar",
    label: "Counters Bar",
    description: "Host and credential totals, plus any counters plugins add",
    defaultEnabled: true,
  },
  {
    id: "quick_actions",
    label: "Quick Actions",
    description: "Shortcuts to add hosts, credentials, settings",
    defaultEnabled: true,
  },
  {
    id: "host_status",
    label: "Host Status",
    description: "Live status list with CPU/RAM per host",
    defaultEnabled: true,
  },
  {
    id: "recent_activity",
    label: "Recent Activity",
    description: "Feed of recent connection events",
    defaultEnabled: true,
  },
];

export const ACCENT_PRESET_COLORS = [
  { label: "Sky Cyan", value: "#38bdf8" },
  { label: "Electric Indigo", value: "#818cf8" },
  { label: "Emerald Teal", value: "#2dd4bf" },
  { label: "Violet", value: "#a855f7" },
  { label: "Blue", value: "#3b82f6" },
  { label: "Emerald", value: "#34d399" },
  { label: "Rose Pink", value: "#f472b6" },
  { label: "Orange", value: "#f59145" },
  { label: "Cyan", value: "#06b6d4" },
  { label: "Red", value: "#f87171" },
  { label: "Amber", value: "#fbbf24" },
  { label: "Crimson", value: "#f43f5e" },
];

export function applyAccentColor(colorValue: string) {
  document.documentElement.style.setProperty("--accent-brand", colorValue);
}

export const FONT_SIZES: { id: FontSizeId; label: string }[] = [
  { id: "xs", label: "XS" },
  { id: "sm", label: "Small" },
  { id: "md", label: "Normal" },
  { id: "lg", label: "Large" },
  { id: "xl", label: "XL" },
];

/** The root font size of each interface size, relative to Normal (16px). */
export const FONT_SIZE_SCALE: Record<FontSizeId, number> = {
  xs: 13 / 16,
  sm: 14.5 / 16,
  md: 1,
  lg: 18 / 16,
  xl: 20 / 16,
};

export function applyFontSize(id: FontSizeId) {
  const root = document.documentElement;
  const size = id in FONT_SIZE_SCALE ? id : "md";
  root.classList.remove("fs-xs", "fs-sm", "fs-md", "fs-lg", "fs-xl");
  root.classList.add(`fs-${size}`);
  localStorage.setItem("termix-font-size", size);

  // Every length is in rem, so the root size scales the whole interface. An
  // earlier desktop build zoomed the window instead; undo that if it did.
  (
    window as Window & {
      electronAPI?: { setZoomFactor?: (factor: number) => void };
    }
  ).electronAPI?.setZoomFactor?.(1);
}

export const UI_FONTS: { id: UiFontId; label: string; family: string }[] = [
  {
    id: "system-sans",
    label: "System Sans",
    family: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
  },
  {
    id: "jetbrains-mono",
    label: "JetBrains Mono",
    family: '"JetBrains Mono Variable", monospace',
  },
  {
    id: "fira-code",
    label: "Fira Code",
    family: '"Fira Code", monospace',
  },
  {
    id: "source-code-pro",
    label: "Source Code Pro",
    family: '"Source Code Pro", monospace',
  },
  {
    id: "caskaydia-cove",
    label: "Caskaydia Cove",
    family: '"Caskaydia Cove Nerd Font Mono", monospace',
  },
];

export function applyUiFont(id: UiFontId) {
  const font = UI_FONTS.find((candidate) => candidate.id === id) ?? UI_FONTS[0];
  document.documentElement.style.setProperty("--font-ui", font.family);
  localStorage.setItem("termix-ui-font", font.id);
}

export const FOLDER_COLORS = [
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#3b82f6",
  "#a855f7",
  "#ec4899",
  "#6b7280",
];
