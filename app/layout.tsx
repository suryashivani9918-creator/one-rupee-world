import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ONE RUPEE WORLD",
  description: "Small Price. Big Possibilities.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
