'use client';

import type { FormEvent } from 'react';
import { useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function DemoClient() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    trackEvent('demo_request_submitted', { location: 'demo_form' });
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 md:px-6">
      <div className="mb-10 space-y-3">
        <h1 className="text-3xl font-semibold md:text-4xl">Request a DataPulse demo</h1>
        <p className="text-secondary">Tell us about your team and we will tailor a walkthrough of DataPulse.</p>
      </div>
      {submitted ? (
        <div className="rounded-lg border border-border bg-muted p-6 text-center">
          <p className="text-lg font-semibold">Thanks for your request!</p>
          <p className="text-sm text-secondary">Our team will reach out within 24 hours.</p>
        </div>
      ) : (
        <form className="space-y-6" onSubmit={handleSubmit}>
          <Input label="Full name" name="name" placeholder="Jane Doe" required />
          <Input label="Work email" name="email" type="email" placeholder="jane@company.com" required />
          <Input label="Company" name="company" placeholder="Company name" required />
          <Input label="Team size" name="teamSize" placeholder="e.g. 25" />
          <Button type="submit" size="lg">Request demo</Button>
        </form>
      )}
    </section>
  );
}
