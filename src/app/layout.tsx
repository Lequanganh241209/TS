import '../app/globals.css';
import { Inter } from 'next/font/google';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Taylor Swift Tour Tickets',
  description: 'Purchase your tickets to see Taylor Swift live!'
};

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head />
      <body className={`${inter.className} bg-background text-foreground`}>{children}</body>
    </html>
  );
}
