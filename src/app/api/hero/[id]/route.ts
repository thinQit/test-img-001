import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { isAdminRequest } from '@/lib/admin';

const heroSchema = z.object({
  title: z.string().optional(),
  tagline: z.string().optional(),
  ctaText: z.string().optional(),
  ctaUrl: z.string().url().optional(),
  screenshotUrl: z.string().url().optional()
});

export async function GET(_request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const hero = await db.hero.findUnique({ where: { id: params.id } });
    if (!hero) {
      return NextResponse.json({ success: false, error: 'Hero not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: hero });
  } catch (_error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch hero' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    if (!isAdminRequest(request)) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    const body = await request.json();
    const data = heroSchema.parse(body);
    const hero = await db.hero.update({ where: { id: params.id }, data });
    return NextResponse.json({ success: true, data: hero });
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: error.errors.map((err) => err.message).join(', ') }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: 'Failed to update hero' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    if (!isAdminRequest(request)) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    await db.hero.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true, data: { id: params.id } });
  } catch (_error) {
    return NextResponse.json({ success: false, error: 'Failed to delete hero' }, { status: 500 });
  }
}
