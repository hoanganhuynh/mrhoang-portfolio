import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const williensCreative = localFont({
  src: [
    { path: "./fonts/williens/Williens-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/williens/Williens-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/williens/Williens-Italic.ttf", weight: "400", style: "italic" },
    { path: "./fonts/williens/Williens-BoldItalic.ttf", weight: "700", style: "italic" },
  ],
  variable: "--font-williens-creative",
  display: "swap",
});

const williensSpace = localFont({
  src: [
    { path: "./fonts/williens/WilliensSpace-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/williens/WilliensSpace-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/williens/WilliensSpace-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/williens/WilliensSpace-Italic.ttf", weight: "400", style: "italic" },
    { path: "./fonts/williens/WilliensSpace-BoldItalic.ttf", weight: "700", style: "italic" },
  ],
  variable: "--font-williens-space",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cv.williens.space"),
  title: "Williens Hoang Nguyen — Digital Product Consultant",
  description:
    "PhD Psychology and Digital Product Consultant. Designing UIUX systems, product journeys, and digital experiences shaped by human behavior.",
  keywords: [
    "Williens Hoang Nguyen",
    "Product Design",
    "Digital Product Consultant",
    "Psychology",
    "Digital Product",
    "Creative Direction",
    "UX/UI",
    "UIUX Designer",
    "Design Systems",
    "Business Administration",
  ],
  openGraph: {
    title: "Williens Hoang Nguyen — Digital Product Consultant",
    description:
      "PhD Psychology and Digital Product Consultant designing UIUX systems and product experiences.",
    type: "website",
    url: "https://cv.williens.space",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${williensCreative.variable} ${williensSpace.variable}`}>
      <body className="bg-bg text-text-primary antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
