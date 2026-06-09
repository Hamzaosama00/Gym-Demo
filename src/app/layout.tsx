import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RAISE THE BAR Gym & Fitness | Premium Gym in Karachi",
  description:
    "Transform your body, build confidence, and achieve your fitness goals with expert trainers and premium equipment at RAISE THE BAR Gym & Fitness in Karachi.",
  keywords: [
    "gym",
    "fitness",
    "Karachi",
    "personal training",
    "luxury gym",
    "Raise the Bar",
    "workout",
    "strength training",
  ],
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfairDisplay.variable} font-sans antialiased bg-black text-white`}
      >
        <div className="min-h-screen flex flex-col">{children}</div>
      </body>
    </html>
  );
}
