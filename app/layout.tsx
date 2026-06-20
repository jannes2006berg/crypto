import type { Metadata } from 'next';
import './globals.css';
import { AppShell } from '@/components/AppShell';
export const metadata: Metadata = { title: 'NeonVault Crypto Portfolio', description: 'Production-grade crypto portfolio tracker' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ru"><body><AppShell>{children}</AppShell></body></html>; }
