import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import type { PricingPlan } from '@prisma/client';
import { db } from '@/lib/db';
import { isAdminRequest } from '@/lib/admin';

const createSchema = z.object({
  name: z.string().min(1),
  priceMonthly: z.number().nonnegative(),
  priceYearly: z.number().nonnegative(),
  features: z.array(z.string()),
  isRecommended: z.boolean().optional()
});

function parseFeatures(value: string | null): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value) as unknown;
    if (Array.isArray(parsed) && parsed.every((item) => typeof item === 'string')) {
      return parsed;
    }
    return [];
  } catch (_error) {
    return [];
  }
}

function mapPlan(plan: PricingPlan) {
  return {
    id: plan.id,
    name: plan.name,
    priceMonthly: plan.priceMonthly,
    priceYearly: plan.priceYearly,
    features: parseFeatures(plan.features),
    isRecommended: plan.isRecommended
  };
}

export async function GET(_request: NextRequest) {
  try {
    const plans = await db.pricingPlan.findMany({ orderBy: { createdAt: 'asc' } });
    return NextResponse.json({ success: true, data: plans.map(mapPlan) });
  } catch (_error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch pricing plans' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!isAdminRequest(request)) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    const body = await request.json();
    const data = createSchema.parse(body);
    const plan = await db.pricingPlan.create({
      data: {
        name: data.name,
        priceMonthly: data.priceMonthly,
        priceYearly: data.priceYearly,
        features: JSON.stringify(data.features),
        isRecommended: data.isRecommended ?? false
      }
    });
    return NextResponse.json({ success: true, data: mapPlan(plan) });
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: error.errors.map((err) => err.message).join(', ') }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: 'Failed to create pricing plan' }, { status: 500 });
  }
}
