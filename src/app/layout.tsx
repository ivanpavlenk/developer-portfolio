import type { Metadata } from 'next';
import { Outfit, Syne } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Developer portfolio',
  description: 'Personal developer portfolio with selected work, background, and contact details.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${outfit.variable} ${syne.variable} antialiased`}>
      <body className="min-h-full bg-canvas font-sans text-text">{children}</body>
    </html>
  );
}
