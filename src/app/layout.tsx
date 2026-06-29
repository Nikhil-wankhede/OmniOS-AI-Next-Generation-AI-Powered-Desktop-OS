import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OmniOS AI — Next-Generation AI-Powered Desktop OS",
  description: "The world's first AI-native operating system capable of running applications from every major ecosystem. Beautiful, secure, fast, and intelligent.",
  keywords: "operating system, AI, desktop, Linux, OmniOS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
