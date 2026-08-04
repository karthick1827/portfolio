import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Background from "@/components/Background";
import CustomCursor from "@/components/CustomCursor";
import EasterEgg from "@/components/EasterEgg";
import { RecruiterModeProvider } from "@/components/RecruiterModeContext";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Karthick N — Full Stack Developer",
  description:
    "Portfolio of Karthick N, a Full Stack Developer at ACL Digital building with React, Next.js, Node.js and modern databases.",
  keywords: [
    "Karthick N",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Software Engineer Chennai",
  ],
  authors: [{ name: "Karthick N" }],
  openGraph: {
    title: "Karthick N — Full Stack Developer",
    description:
      "Portfolio of Karthick N — Full Stack Developer at ACL Digital. React, Next.js, Node.js, and full-stack projects.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg-0 text-foreground selection:bg-accent-violet">
        <RecruiterModeProvider>
          <Background />
          <CustomCursor />
          <EasterEgg />
          {children}
        </RecruiterModeProvider>
      </body>
    </html>
  );
}
