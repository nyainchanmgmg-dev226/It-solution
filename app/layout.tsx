import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "IT Solutions | IT Support, Networking & CCTV",
    template: "%s | IT Solutions",
  },

  description:
    "Professional IT support, network installation, CCTV security and technology solutions for businesses.",

  keywords: [
    "IT Support",
    "Network Installation",
    "CCTV Installation",
    "IT Solutions",
    "Computer Networking",
    "IT Services",
  ],

  authors: [
    {
      name: "IT Solutions",
    },
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "IT Solutions | IT Support, Networking & CCTV",
    description:
      "Professional IT support, networking, CCTV security and technology solutions.",
    type: "website",
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
