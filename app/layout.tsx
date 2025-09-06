import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CryptoPulse - Real-time Crypto Alerts & Insights',
  description: 'Stay ahead of the crypto curve with real-time alerts and market insights.',
  keywords: 'crypto, alerts, Base, miniapp, real-time, market, insights',
  openGraph: {
    title: 'CryptoPulse',
    description: 'Real-time crypto market monitoring and alerts',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
