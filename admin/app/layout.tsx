import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FitZone Admin Panel",
  description: "FitZone Gym Management System - Admin Dashboard",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="noise">{children}</body>
    </html>
  );
}
