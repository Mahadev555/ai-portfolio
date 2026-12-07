import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mahadev-ai.in"),
  title: "Mahadev Manerikar | AI Engineer",
  description:
    "AI Engineer building production-grade multi-agent orchestration and RAG systems on Azure.",
  icons: {
    icon: "/mahadev-manerikar.png",
  },
  openGraph: {
    title: "Mahadev Manerikar | AI Engineer",
    description:
      "Production AI, agent orchestration, and backend systems built for real-world impact.",
    type: "website",
    images: [
      {
        url: "/portfolio-preview.png",
        width: 1200,
        height: 630,
        alt: "Mahadev Manerikar AI Engineer portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahadev Manerikar | AI Engineer",
    description:
      "Production AI, agent orchestration, and backend systems built for real-world impact.",
    images: ["/portfolio-preview.png"],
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
