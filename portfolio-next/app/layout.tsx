import type { Metadata } from 'next';
import './globals.css';
import { PROFILE } from '@/data/portfolio-data';

export const metadata: Metadata = {
  title: `${PROFILE.name} | Computer Engineering Student & Developer`,
  description:
    'Portfolio of Prapti Manoj Meher, a Computer Engineering student and developer building web and mobile applications with Angular, Flutter, Java and Spring Boot.',
  keywords: [
    'Prapti Manoj Meher',
    'Computer Engineering',
    'Developer Portfolio',
    'Angular Developer',
    'Flutter Developer',
    'Java Spring Boot',
  ],
  authors: [{ name: PROFILE.name }],
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    title: `${PROFILE.name} | Computer Engineering Student & Developer`,
    description:
      'Portfolio showcasing projects, skills and experience in web and mobile application development.',
  },
};

export const viewport = {
  themeColor: '#0f6b4c',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
