import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { api } from '@/lib/api';
import type { Hero, SiteSettings } from '@/types';

const HomeClient = dynamic(() => import('@/components/home/HomeClient'), { ssr: false });

export async function generateMetadata(): Promise<Metadata> {
  try {
    const [hero, settings] = await Promise.all([
      api.get<Hero>('/api/hero'),
      api.get<SiteSettings>('/api/site-settings')
    ]);

    const title = settings?.metaTitle ?? `DataPulse — ${hero?.title ?? 'SaaS Analytics Dashboard'}`;
    const description =
      settings?.metaDescription ??
      hero?.tagline ??
      'Real-time insights, automated reporting, and AI-powered alerts for modern SaaS teams.';

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: 'website',
        images: settings?.ogImage ? [settings.ogImage] : undefined
      },
      alternates: {
        canonical: '/'
      }
    };
  } catch (_error) {
    return {
      title: 'Home — DataPulse',
      description: 'A modern analytics dashboard for high-growth SaaS teams.',
      openGraph: {
        title: 'Home — DataPulse',
        description: 'A modern analytics dashboard for high-growth SaaS teams.',
        type: 'website'
      },
      alternates: {
        canonical: '/'
      }
    };
  }
}

export default function HomePage() {
  return <HomeClient />;
}
