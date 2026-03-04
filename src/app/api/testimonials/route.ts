import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { isAdminRequest } from '@/lib/admin';

const createSchema = z.object({
  quote: z.string().min(1),
  author: z.string().min(1),
  role: z.string().min(1),
  avatarUrl: z.string().url().optional()
});

export async function GET(_request: NextRequest) {
  try {
    const testimonials = await db.testimonial.findMany({ orderBy: { createdAt: 'asc' } });
    return NextResponse.json({ success: true, data: testimonials });
  } catch (_error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch testimonials' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!isAdminRequest(request)) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    const body = await request.json();
    const data = createSchema.parse(body);
    const testimonial = await db.testimonial.create({ data });
    return NextResponse.json({ success: true, data: testimonial });
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: error.errors.map((err) => err.message).join(', ') }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: 'Failed to create testimonial' }, { status: 500 });
  }
}
