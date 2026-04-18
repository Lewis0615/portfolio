import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "John Lewis Oliquiano | Portfolio",
  description:
    "A modern portfolio for a web designer focused on clarity, performance, and conversion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
