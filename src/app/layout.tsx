import './globals.css';
import type { Metadata } from 'next';
import Navigation from '@/components/layout/Navigation';

export const metadata: Metadata = {
  title: 'DataPulse — SaaS Analytics Dashboard',
  description: 'A modern, responsive landing page for DataPulse — a SaaS analytics dashboard. The site highlights the product with a hero containing a screenshot, a features grid, tiered pricing cards, and customer testimonials. Admin CRUD endpoints allow content updates and a simple health endpoint for monitoring.',
  openGraph: {
    title: 'DataPulse — SaaS Analytics Dashboard',
    description: 'A modern, responsive landing page for DataPulse — a SaaS analytics dashboard. The site highlights the product with a hero containing a screenshot, a features grid, tiered pricing cards, and customer testimonials.',
    type: 'website'
  },
  alternates: {
    canonical: '/'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <Navigation />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
