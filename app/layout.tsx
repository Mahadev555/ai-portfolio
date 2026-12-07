import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mahadev-ai.in"),
  title: "Mahadev Manerikar | AI Engineer",
  description:
    "AI Engineer building production-grade multi-agent orchestration and RAG systems on Azure.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/mahadev-manerikar.png",
  },
  openGraph: {
    title: "Mahadev Manerikar | AI Engineer",
    description:
      "Production AI, agent orchestration, and backend systems built for real-world impact.",
    type: "website",
    url: "https://mahadev-ai.in/",
    images: [
      {
        url: "/portfolio-preview2.png",
        width: 1917,
        height: 867,
        alt: "Mahadev Manerikar AI Engineer portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahadev Manerikar | AI Engineer",
    description:
      "Production AI, agent orchestration, and backend systems built for real-world impact.",
    images: ["/portfolio-preview2.png"],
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
