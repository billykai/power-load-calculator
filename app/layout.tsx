import type { Metadata, Viewport } from "next";
import "./globals.css";
import PWARegister from "./pwa-register";

export const metadata: Metadata = {
  title: "ระบบคำนวณโหลดไฟฟ้าในบ้าน",
  description:
    "คำนวณกำลังไฟ (P), กระแส (I), ความต้านทาน (R), พลังงาน kWh/เดือน และค่าไฟ บาท/เดือน",
  manifest: "/manifest.webmanifest",
  applicationName: "โหลดไฟฟ้า",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "โหลดไฟฟ้า",
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1220",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body>
        {children}
        <PWARegister />
      </body>
    </html>
  );
}
