'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { trackEvent } from '@/lib/analytics';
import type { PricingPlan } from '@/types';
import Card, { CardContent, CardFooter, CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Spinner from '@/components/ui/Spinner';

export default function PricingClient() {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.get<PricingPlan[]>('/api/pricing');
        setPlans(data ?? []);
      } catch (_error) {
        setPlans([]);
        setErrorMessage('Pricing is temporarily unavailable. Please try again soon.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-6xl items-center justify-center px-4 py-20">
        <Spinner />
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <div className="mb-10 space-y-3">
        <h1 className="text-3xl font-semibold md:text-4xl">DataPulse pricing</h1>
        <p className="text-secondary">Choose the plan that matches your analytics maturity.</p>
        {errorMessage ? <p className="text-sm text-secondary">{errorMessage}</p> : null}
      </div>
      <div className="mb-10 inline-flex rounded-full border border-border bg-background p-1">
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
      {plans.length === 0 ? (
        <p className="text-secondary">Pricing plans are being updated. Please check back soon.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => {
            const price = billing === 'monthly' ? plan.priceMonthly : plan.priceYearly;
            return (
              <Card key={plan.id} className={`${plan.isRecommended ? 'border-primary shadow-lg' : ''}`}>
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
    </section>
  );
}
