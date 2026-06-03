import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'KSK Advisors | Banking Experience. Business Results.',
  description: 'KSK Advisors brings 80+ years of combined institutional banking expertise to your business. Project funding, DPR preparation, real estate advisory, and corporate training — Indirapuram, Ghaziabad.',
  keywords: 'project funding, DPR preparation, MSME loans, CGTMSE, SIDBI, business loans Ghaziabad, real estate funding, CMA data, corporate training',
  authors: [{ name: 'KSK Advisors' }],
  openGraph: {
    title: 'KSK Advisors | Banking Experience. Business Results.',
    description: '80+ years of combined institutional banking expertise. Project funding, DPR, real estate advisory & corporate training.',
    type: 'website',
    locale: 'en_IN',
    url: 'https://kskadvisors.in',
    siteName: 'KSK Advisors',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KSK Advisors | Banking Experience. Business Results.',
    description: '80+ years of combined institutional banking expertise.',
  },
  robots: { index: true, follow: true },
  themeColor: '#040e20',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,300&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>{children}</body>
    </html>
  );
}
