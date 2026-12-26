import type { Metadata } from "next";
import { Anton, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Open-Domain | 108 Open-Source Domain, DNS, RDAP, Email, Web & Network Tools in Blood",
  description:
    "The 108-tool open-source domain intelligence engine in one 3.7 MB native Blood binary: authoritative RDAP/WHOIS, global DNS & DNSSEC, email security, HTTP/CSP headers, hosting/ASN/BGP/subnets, takeover recon, aftermarket pricing, valuation, cross-TLD scans, HTTP console, and 24 native MCP tools.",
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "https://open-domain.com/" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-clot text-bone antialiased selection:bg-arterial selection:text-clot overflow-x-hidden">
        {/* Blood-ecosystem organic ink-stamp displacement filters */}
        <svg className="fixed w-0 h-0 pointer-events-none" aria-hidden="true">
          <filter id="od-stamp-ink" x="-12%" y="-25%" width="124%" height="150%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.055 0.085" numOctaves="2" seed="7" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="od-stamp-ink-2" x="-12%" y="-25%" width="124%" height="150%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.05 0.08" numOctaves="2" seed="19" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="od-stamp-ink-3" x="-12%" y="-25%" width="124%" height="150%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.06 0.09" numOctaves="2" seed="31" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="2.8" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <div className="od-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
