import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import type { PricingPlan } from '@prisma/client';
import { db } from '@/lib/db';
import { isAdminRequest } from '@/lib/admin';

const updateSchema = z.object({
  name: z.string().min(1).optional(),
  priceMonthly: z.number().nonnegative().optional(),
  priceYearly: z.number().nonnegative().optional(),
  features: z.array(z.string()).optional(),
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

export async function GET(_request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const plan = await db.pricingPlan.findUnique({ where: { id: params.id } });
    if (!plan) {
      return NextResponse.json({ success: false, error: 'Pricing plan not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: mapPlan(plan) });
  } catch (_error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch pricing plan' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    if (!isAdminRequest(request)) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    const body = await request.json();
    const data = updateSchema.parse(body);
    const plan = await db.pricingPlan.update({
      where: { id: params.id },
      data: {
        name: data.name,
        priceMonthly: data.priceMonthly,
        priceYearly: data.priceYearly,
        features: data.features ? JSON.stringify(data.features) : undefined,
        isRecommended: data.isRecommended
      }
    });
    return NextResponse.json({ success: true, data: mapPlan(plan) });
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: error.errors.map((err) => err.message).join(', ') }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: 'Failed to update pricing plan' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    if (!isAdminRequest(request)) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    await db.pricingPlan.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true, data: { id: params.id } });
  } catch (_error) {
    return NextResponse.json({ success: false, error: 'Failed to delete pricing plan' }, { status: 500 });
  }
}
