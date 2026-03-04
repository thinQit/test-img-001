import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { isAdminRequest } from '@/lib/admin';

const createSchema = z.object({
  icon: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1)
});

export async function GET(_request: NextRequest) {
  try {
    const features = await db.feature.findMany({ orderBy: { createdAt: 'asc' } });
    return NextResponse.json({ success: true, data: features });
  } catch (_error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch features' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!isAdminRequest(request)) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    const body = await request.json();
    const data = createSchema.parse(body);
    const feature = await db.feature.create({ data });
    return NextResponse.json({ success: true, data: feature });
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: error.errors.map((err) => err.message).join(', ') }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: 'Failed to create feature' }, { status: 500 });
  }
}
