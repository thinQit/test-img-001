'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { api } from '@/lib/api';
import { trackEvent } from '@/lib/analytics';
import type { Feature, Hero, PricingPlan, Testimonial } from '@/types';
import Button from '@/components/ui/Button';
import Card, { CardContent, CardFooter, CardHeader } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Spinner from '@/components/ui/Spinner';

const fallbackHero: Hero = {
  id: 'fallback',
  title: 'DataPulse turns analytics into action',
  tagline: 'Real-time insights, automated reporting, and AI-powered alerts for modern SaaS teams.',
  ctaText: 'Start free trial',
  ctaUrl: '/demo'
};

const fallbackFeatures: Feature[] = [
  { id: '1', icon: '📊', title: 'Live dashboards', description: 'Monitor KPIs across products and regions with 1-second refresh.' },
  { id: '2', icon: '🤖', title: 'Smart anomaly alerts', description: 'Get notified when revenue, churn, or adoption trends shift.' },
  { id: '3', icon: '🧩', title: 'Unified data model', description: 'Connect data sources and build a single source of truth.' },
  { id: '4', icon: '⚡', title: 'Instant shareables', description: 'Share reports with stakeholders via secure, branded links.' }
];

const fallbackPricing: PricingPlan[] = [
  { id: 'starter', name: 'Starter', priceMonthly: 49, priceYearly: 39, features: ['3 dashboards', 'Weekly reports', 'Email alerts'], isRecommended: false },
  { id: 'growth', name: 'Growth', priceMonthly: 129, priceYearly: 99, features: ['Unlimited dashboards', 'Daily reports', 'Slack + webhook alerts'], isRecommended: true },
  { id: 'enterprise', name: 'Enterprise', priceMonthly: 299, priceYearly: 249, features: ['Custom SLAs', 'Dedicated analyst', 'Private cloud option'], isRecommended: false }
];

const fallbackTestimonials: Testimonial[] = [
  { id: 't1', quote: 'DataPulse gave our team instant clarity on customer churn drivers.', author: 'Elena Morano', role: 'VP Analytics, OptimaCloud' },
  { id: 't2', quote: 'We cut reporting time by 70% after switching to DataPulse.', author: 'Marcus Lee', role: 'Director of BI, BrightFlow' },
  { id: 't3', quote: 'The anomaly alerts saved us from a billing outage within minutes.', author: 'Priya Shah', role: 'Head of Growth, LanePay' }
];

export default function HomeClient() {
  const [hero, setHero] = useState<Hero | null>(null);
  const [features, setFeatures] = useState<Feature[] | null>(null);
  const [pricing, setPricing] = useState<PricingPlan[] | null>(null);
  const [testimonials, setTestimonials] = useState<Testimonial[] | null>(null);
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const [heroData, featuresData, pricingData, testimonialsData] = await Promise.all([
          api.get<Hero>('/api/hero'),
          api.get<Feature[]>('/api/features'),
          api.get<PricingPlan[]>('/api/pricing'),
          api.get<Testimonial[]>('/api/testimonials')
        ]);
        setHero(heroData ?? fallbackHero);
        setFeatures(featuresData ?? fallbackFeatures);
        setPricing(pricingData ?? fallbackPricing);
        setTestimonials(testimonialsData ?? fallbackTestimonials);
      } catch (_error) {
        setHero(fallbackHero);
        setFeatures(fallbackFeatures);
        setPricing(fallbackPricing);
        setTestimonials(fallbackTestimonials);
        setErrorMessage('Showing preview content while we refresh the latest data.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    if ((testimonials?.length ?? 0) <= 1) return;
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => prev + 1);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials?.length]);

  const displayedHero = hero ?? fallbackHero;
  const displayedFeatures = features ?? fallbackFeatures;
  const displayedPricing = pricing ?? fallbackPricing;
  const displayedTestimonials = testimonials ?? fallbackTestimonials;

  const activeQuote = useMemo(() => {
    if ((displayedTestimonials?.length ?? 0) === 0) return fallbackTestimonials[0];
    return displayedTestimonials[activeTestimonial % displayedTestimonials.length];
  }, [activeTestimonial, displayedTestimonials]);

  const handlePrimaryCta = () => {
    trackEvent('primary_cta_click', { location: 'hero' });
  };

  if (loading) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-6xl items-center justify-center px-4 py-20">
        <Spinner />
      </section>
    );
  }

  return (
    <div>
      <section className="bg-muted/40">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2 md:items-center md:px-6">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">DataPulse Analytics</p>
            <h1 className="text-3xl font-semibold leading-tight text-foreground md:text-5xl">
              {displayedHero.title || 'DataPulse turns analytics into action'}
            </h1>
            <p className="text-base text-secondary md:text-lg">
              {displayedHero.tagline || 'Real-time insights, automated reporting, and AI-powered alerts for modern SaaS teams.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={handlePrimaryCta} aria-label="Start free trial">
                {displayedHero.ctaText || 'Start free trial'}
              </Button>
              <Button variant="outline" size="lg" aria-label="Request a demo" onClick={() => trackEvent('secondary_cta_click', { location: 'hero' })}>
                Request a demo
              </Button>
            </div>
            <p className="text-sm text-secondary">Trusted by 1,200+ high-growth SaaS teams</p>
            {errorMessage ? <p className="text-xs text-secondary">{errorMessage}</p> : null}
          </div>
          <div className="rounded-2xl border border-border bg-background p-4 shadow-lg">
            <Image
              src="/images/hero.jpg"
              alt="DataPulse dashboard preview"
              width={1200}
              height={675}
              className="h-auto w-full rounded-xl object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="mb-10 grid gap-8 md:grid-cols-2 md:items-center">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold md:text-3xl">Insights your team can act on instantly</h2>
            <p className="text-secondary">
              Connect every data source, visualize performance, and deliver insights to every stakeholder.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-background p-3 shadow-sm">
            <Image
              src="/images/feature.jpg"
              alt="DataPulse feature overview"
              width={1200}
              height={675}
              className="h-auto w-full rounded-xl object-cover"
            />
          </div>
        </div>
        {displayedFeatures.length === 0 ? (
          <p className="text-secondary">Feature updates are on the way. Check back soon.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {displayedFeatures.map((feature) => (
              <Card key={feature.id} className="h-full">
                <CardHeader>
                  <div className="text-2xl">{feature.icon || '✨'}</div>
                  <h3 className="text-lg font-semibold">{feature.title || 'Feature title'}</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-secondary">{feature.description || 'Feature description'}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section className="bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold md:text-3xl">Pricing built for every stage</h2>
              <p className="text-secondary">Switch between monthly and yearly plans to lock in savings.</p>
            </div>
            <div className="inline-flex rounded-full border border-border bg-background p-1">
              <button
                className={`rounded-full px-4 py-2 text-sm font-medium ${billing === 'monthly' ? 'bg-primary text-white' : 'text-secondary'}`}
                onClick={() => setBilling('monthly')}
                aria-pressed={billing === 'monthly'}
                type="button"
              >
                Monthly
              </button>
              <button
                className={`rounded-full px-4 py-2 text-sm font-medium ${billing === 'yearly' ? 'bg-primary text-white' : 'text-secondary'}`}
                onClick={() => setBilling('yearly')}
                aria-pressed={billing === 'yearly'}
                type="button"
              >
                Yearly
              </button>
            </div>
          </div>
          {displayedPricing.length === 0 ? (
            <p className="text-secondary">Pricing details are being refreshed. Please check back soon.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {displayedPricing.map((plan) => {
                const price = billing === 'monthly' ? plan.priceMonthly : plan.priceYearly;
                return (
                  <Card key={plan.id} className={`h-full ${plan.isRecommended ? 'border-primary shadow-lg' : ''}`}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">{plan.name}</h3>
                        {plan.isRecommended ? <Badge variant="warning">Recommended</Badge> : null}
                      </div>
                      <p className="text-3xl font-semibold">
                        {price ? `$${price}` : 'Contact us'}
                        <span className="text-sm font-normal text-secondary">/mo</span>
                      </p>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-secondary">
                        {(plan.features || []).map((feature, index) => (
                          <li key={`${plan.id}-${index}`} className="flex items-start gap-2">
                            <span className="text-primary">•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardFooter>
                      <Button
                        className="w-full"
                        variant={plan.isRecommended ? 'primary' : 'outline'}
                        onClick={() => trackEvent('pricing_cta_click', { plan: plan.name ?? 'unknown' })}
                      >
                        Choose {plan.name}
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="mb-8 flex flex-col gap-3">
          <h2 className="text-2xl font-semibold md:text-3xl">Loved by analytics leaders</h2>
          <p className="text-secondary">Hear how teams are transforming their reporting stack with DataPulse.</p>
        </div>
        {displayedTestimonials.length === 0 ? (
          <p className="text-secondary">Testimonials are on the way. Check back soon.</p>
        ) : (
          <div className="rounded-2xl border border-border bg-background p-8 shadow-sm">
            <p className="text-lg font-medium">“{activeQuote?.quote ?? fallbackTestimonials[0].quote}”</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold">{activeQuote?.author ?? fallbackTestimonials[0].author}</p>
                <p className="text-xs text-secondary">{activeQuote?.role ?? fallbackTestimonials[0].role}</p>
              </div>
              <div className="flex gap-2">
                {displayedTestimonials.map((_, index) => (
                  <button
                    key={`testimonial-dot-${index}`}
                    className={`h-2 w-2 rounded-full ${index === activeTestimonial % displayedTestimonials.length ? 'bg-primary' : 'bg-border'}`}
                    onClick={() => setActiveTestimonial(index)}
                    aria-label={`Show testimonial ${index + 1}`}
                    type="button"
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="relative overflow-hidden bg-foreground">
        <Image
          src="/images/cta.jpg"
          alt="DataPulse call to action"
          width={1200}
          height={675}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-16 text-center text-white md:px-6">
          <h2 className="text-2xl font-semibold md:text-3xl">Ready to see DataPulse in action?</h2>
          <p className="max-w-2xl text-sm text-white/80 md:text-base">
            Start your free trial today or request a tailored demo for your analytics team.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button size="lg" onClick={handlePrimaryCta} aria-label="Start free trial">
              Start free trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              onClick={() => trackEvent('secondary_cta_click', { location: 'cta' })}
            >
              Request a demo
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-6">
          <div>
            <p className="text-lg font-semibold">DataPulse</p>
            <p className="text-sm text-secondary">Analytics that moves your business forward.</p>
          </div>
          <div className="flex gap-4 text-sm text-secondary">
            <a href="/pricing" className="hover:text-primary">Pricing</a>
            <a href="/demo" className="hover:text-primary">Request demo</a>
            <a href="mailto:hello@datapulse.com" className="hover:text-primary">Contact</a>
          </div>
          <p className="text-xs text-secondary">© 2024 DataPulse. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
