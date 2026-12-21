import "@fontsource/chakra-petch/500.css";
import "@fontsource/chakra-petch/600.css";
import "@fontsource/chakra-petch/700.css";
import "@fontsource/ibm-plex-sans-thai/300.css";
import "@fontsource/ibm-plex-sans-thai/400.css";
import "@fontsource/ibm-plex-sans-thai/500.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { site } from "@/content";
import { checkContent } from "@/lib/check-content";
import { themeCss, themeBg } from "@/lib/theme";

export const metadata = {
  title: `${site?.name || "AI Cyber Hackathon"} | ${site?.organizer || ""} KMITL`.trim(),
  description: site?.description || "",
};

export const viewport = {
  themeColor: themeBg(),
};

export default function RootLayout({ children }) {
  checkContent(); // เตือนเป็นภาษาไทยในเทอร์มินัลถ้าเนื้อหาใน content/ ไม่ครบ/ผิด
  return (
    <html lang="th" suppressHydrationWarning>
      <head>
        {/* บอก CSS ว่ามี JS: ใช้ซ่อนองค์ประกอบที่รอ animation ตอนเลื่อนมาถึง */}
        {/* สีจาก content/theme.js */}
        <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
