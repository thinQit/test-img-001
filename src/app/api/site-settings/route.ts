import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { isAdminRequest } from '@/lib/admin';

const settingsSchema = z.object({
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  ogImage: z.string().url().optional()
});

export async function GET(_request: NextRequest) {
  try {
    const settings = await db.siteSettings.findFirst();
    return NextResponse.json({ success: true, data: settings });
  } catch (_error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch site settings' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!isAdminRequest(request)) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    const body = await request.json();
    const data = settingsSchema.parse(body);
    const settings = await db.siteSettings.create({ data });
    return NextResponse.json({ success: true, data: settings });
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: error.errors.map((err) => err.message).join(', ') }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: 'Failed to create site settings' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    if (!isAdminRequest(request)) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    const body = await request.json();
    const data = settingsSchema.parse(body);
    const existing = await db.siteSettings.findFirst();
    const settings = existing
      ? await db.siteSettings.update({ where: { id: existing.id }, data })
      : await db.siteSettings.create({ data });
    return NextResponse.json({ success: true, data: settings });
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: error.errors.map((err) => err.message).join(', ') }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: 'Failed to update site settings' }, { status: 500 });
  }
}
