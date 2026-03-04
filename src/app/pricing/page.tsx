import type { Metadata } from 'next';
import PricingClient from '@/components/pricing/PricingClient';

export const metadata: Metadata = {
  title: 'Pricing — DataPulse',
  description: 'Detailed pricing plans for DataPulse with monthly and yearly billing options.',
  alternates: {
    canonical: '/pricing'
  },
  openGraph: {
    title: 'Pricing — DataPulse',
    description: 'Detailed pricing plans for DataPulse with monthly and yearly billing options.',
    type: 'website'
  }
};

export default function PricingPage() {
  return <PricingClient />;
}
