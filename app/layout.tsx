import './globals.css';
import type { Metadata } from 'next';
import { Montserrat, Open_Sans } from 'next/font/google';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const montserrat = Montserrat({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat'
});

const openSans = Open_Sans({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-opensans'
});

export const metadata: Metadata = {
  title: 'ClimaHorizon Initiative - Building Climate-Resilient Future',
  description: 'Building a climate-resilient future through technology, innovation, and community action. AI-powered climate solutions and youth leadership programs.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${montserrat.variable} ${openSans.variable}`}>
      <body className="font-body bg-white text-gray-900">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}