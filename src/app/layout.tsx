import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Martin Carl Cuenca — Software Engineer",
  description:
    "Portfolio of Martin Carl M. Cuenca, a software engineer specializing in Java, Python, REST APIs, and AI-integrated solutions based in Metro Manila, Philippines.",
  keywords: ["software engineer", "Java developer", "prompt engineer", "REST API", "Spring Boot", "portfolio"],
  openGraph: {
    title: "Martin Carl Cuenca — Software Engineer",
    description: "Software engineer specializing in Java, Python, REST APIs, and AI-integrated solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
