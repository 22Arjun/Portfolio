import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Arjun Singh Bhadauriya — Full Stack Software Engineer",
  description:
    "Full Stack Software Engineer in Bengaluru building web applications, backend systems, and AI-powered features.",
  keywords: [
    "Arjun Singh Bhadauriya",
    "Full Stack Software Engineer",
    "Next.js Developer",
    "MERN Developer",
    "AI Engineer",
    "Bengaluru",
  ],
  authors: [{ name: "Arjun Singh Bhadauriya" }],
  openGraph: {
    title: "Arjun Singh Bhadauriya — Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer in Bengaluru building web applications, backend systems, and AI-powered features.",
    type: "profile",
    images: [{ url: "/arjun-singh-bhadauriya.jpg", alt: "Arjun Singh Bhadauriya" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arjun Singh Bhadauriya — Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer in Bengaluru building web applications, backend systems, and AI-powered features.",
    images: ["/arjun-singh-bhadauriya.jpg"],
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
      <body className={`${geist.variable} ${instrumentSerif.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Arjun Singh Bhadauriya",
              jobTitle: "Full Stack Software Engineer",
              email: "mailto:arjun22august@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Bengaluru",
                addressCountry: "IN",
              },
              alumniOf: "Madhav Institute of Technology and Science",
              sameAs: [
                "https://github.com/22Arjun/",
                "https://www.linkedin.com/in/arjun-singh-bhadauriya/",
                "https://x.com/ArjunSBhadoriya",
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
