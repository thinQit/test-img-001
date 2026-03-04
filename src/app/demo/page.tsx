import type { Metadata } from 'next';
import DemoClient from '@/components/demo/DemoClient';

export const metadata: Metadata = {
  title: 'Request a Demo — DataPulse',
  description: 'Schedule a personalized demo of DataPulse for your analytics team.',
  alternates: {
    canonical: '/demo'
  },
  openGraph: {
    title: 'Request a Demo — DataPulse',
    description: 'Schedule a personalized demo of DataPulse for your analytics team.',
    type: 'website'
  }
};

export default function DemoPage() {
  return <DemoClient />;
}
