import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'KNUST Academic Hub', description: 'Everything you need to excel at KNUST.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
