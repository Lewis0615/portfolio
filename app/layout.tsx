import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "John Lewis Oliquiano | Portfolio",
  description:
    "A responsive UI/UX portfolio for John Lewis Oliquiano featuring projects, skills, and contact details.",
  metadataBase: new URL("http://localhost:3000"),
  openGraph: {
    title: "John Lewis Oliquiano | Portfolio",
    description:
      "A responsive UI/UX portfolio for John Lewis Oliquiano featuring projects, skills, and contact details.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "John Lewis Oliquiano | Portfolio",
    description:
      "A responsive UI/UX portfolio for John Lewis Oliquiano featuring projects, skills, and contact details.",
  },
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
