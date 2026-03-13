import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Numbered Notation to Keyboard Converter',
  description: 'Convert numbered piano sheet images into playable game keyboard keys.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
