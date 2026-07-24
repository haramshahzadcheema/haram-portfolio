import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://haram-portfolio-lake.vercel.app"),
  title: {
    default: "Haram Shahzad Cheema \u2014 Software Engineer",
    template: "%s \u2014 Haram Shahzad Cheema",
  },
  description:
    "Computer Science student at NUST building software, AI, and full-stack projects.",
  openGraph: {
    title: "Haram Shahzad Cheema \u2014 Software Engineer",
    description:
      "Computer Science student at NUST building software, AI, and full-stack projects.",
    url: "https://haram-portfolio-lake.vercel.app",
    siteName: "Haram Shahzad Cheema",
    type: "website",
    images: [{ url: "/uploads/hero-portrait.png", width: 1200, height: 1200 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Haram Shahzad Cheema \u2014 Software Engineer",
    description:
      "Computer Science student at NUST building software, AI, and full-stack projects.",
    images: ["/uploads/hero-portrait.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
