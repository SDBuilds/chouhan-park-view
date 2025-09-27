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
    default: "Chouhan Park View - Premier Real Estate in Bhilai City Centre",
    template: "%s | Chouhan Park View"
  },
  description: "Discover luxury living at Chouhan Park View in Bhilai City Centre. Premium bungalows, plots, flats, and commercial spaces with world-class amenities. Your dream home awaits.",
  keywords: [
    "real estate",
    "Bhilai",
    "Chhattisgarh",
    "bungalows",
    "flats",
    "plots",
    "commercial spaces",
    "luxury homes",
    "Chouhan Park View",
    "property investment",
    "residential projects"
  ],
  authors: [{ name: "Chouhan Group" }],
  creator: "Chouhan Group",
  publisher: "Chouhan Group",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://chouhanparkview.com'), // Replace with your actual domain
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://chouhanparkview.com',
    siteName: 'Chouhan Park View',
    title: 'Chouhan Park View - Premier Real Estate in Bhilai City Centre',
    description: 'Discover luxury living at Chouhan Park View in Bhilai City Centre. Premium bungalows, plots, flats, and commercial spaces with world-class amenities.',
    images: [
      {
        url: '/og-image.jpg', // You'll need to add this image
        width: 1200,
        height: 630,
        alt: 'Chouhan Park View - Premier Real Estate Development',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chouhan Park View - Premier Real Estate in Bhilai City Centre',
    description: 'Discover luxury living at Chouhan Park View in Bhilai City Centre. Premium bungalows, plots, flats, and commercial spaces.',
    images: ['/twitter-image.jpg'], // You'll need to add this image
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code', // Add your Google Search Console verification code
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
