import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GrapesJS Editor',
  description: 'Visual page editor built with Next.js and GrapesJS',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}