// แปลง content/theme.js เป็นตัวแปร CSS (:root) — ค่าที่ผิดจะถูกข้าม ใช้ค่าตั้งต้นใน globals.css แทน
import { theme } from "@/content/theme";

// ชื่อใน theme.js -> ชื่อตัวแปร CSS
export const THEME_KEYS = {
  bg: "--bg", ink: "--ink",
  red: "--red", redPanel: "--red-panel",
  blue: "--blue", bluePanel: "--blue-panel",
  purple: "--purple", purplePanel: "--purple-panel",
  lavender: "--lavender", lavenderPanel: "--lavender-panel",
};

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const FUNC = /^(?:rgb|rgba|hsl|hsla)\(\s*[-\d.%\s,/deg]+\)$/i;
export const validColor = (v) => typeof v === "string" && (HEX.test(v.trim()) || FUNC.test(v.trim()));

export const DEFAULT_BG = "#090B24";

export function themeCss() {
  const t = theme && typeof theme === "object" ? theme : {};
  const decl = Object.entries(THEME_KEYS)
    .filter(([k]) => validColor(t[k]))
    .map(([k, v]) => `${v}:${t[k].trim()}`)
    .join(";");
  return decl ? `:root{${decl}}` : "";
}

export const themeBg = () => (validColor(theme?.bg) ? theme.bg.trim() : DEFAULT_BG);
