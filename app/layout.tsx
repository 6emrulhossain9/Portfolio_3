import type { Metadata, Viewport } from 'next';
import { Jersey_25, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jersey25 = Jersey_25({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-pixel',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#f5f5f0',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Md. Emrul Hossain — Cybersecurity, Cloud & Web Engineering',
  description:
    'Personal portfolio of Md. Emrul Hossain — Computer Science undergraduate in Dhaka focused on cybersecurity analysis, TryHackMe Top 5% labs, AWS cloud security, and modern web applications.',
  keywords: [
    'Md. Emrul Hossain',
    'Emrul Hossain',
    'Cybersecurity Analyst',
    'TryHackMe Top 5%',
    'Cloud Security',
    'DevSecOps',
    'Web Engineering',
    'Dhaka Bangladesh',
  ],
  authors: [{ name: 'Md. Emrul Hossain' }],
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Md. Emrul Hossain — Cybersecurity, Cloud & Web Engineering',
    description:
      'TryHackMe Top 5% practitioner, CS undergraduate, and web builder based in Dhaka, Bangladesh. Security labs, cloud monitoring, and shipped web apps.',
    type: 'website',
    locale: 'en_US',
    url: 'https://6emrulhossain9.vercel.app/',
    siteName: 'Md. Emrul Hossain',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Md. Emrul Hossain — Cybersecurity, Cloud & Web Engineering',
    description:
      'TryHackMe Top 5% practitioner, CS undergraduate, and web builder based in Dhaka, Bangladesh.',
    creator: '@6emrulhossain9',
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
      className={`${jersey25.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
