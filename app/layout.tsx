
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aniket Singh | Web Developer",
  description:
    "Aniket Singh - Web Developer specializing in Next.js, React, JavaScript, Node.js, MongoDB and Shopify development.",
  keywords: [
    "Aniket Singh",
    "Web Developer",
    "Next.js Developer",
    "React Developer",
    "Full Stack Developer",
    "Shopify Developer",
  ],
  authors: [{ name: "Aniket Singh" }],
  openGraph: {
    title: "Aniket Singh | Web Developer",
    description:
      "Building modern, responsive and high-performance web experiences.",
    type: "website",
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
