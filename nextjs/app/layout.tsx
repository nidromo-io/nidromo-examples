import type { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'Standings – Nidromo example',
  description: 'A league table rendered with Next.js and the Nidromo API',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
