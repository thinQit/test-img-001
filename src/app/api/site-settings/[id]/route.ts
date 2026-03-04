import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/lib/db';
import { isAdminRequest } from '@/lib/admin';

const updateSchema = z.object({
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  ogImage: z.string().url().optional()
});

export async function GET(_request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const settings = await db.siteSettings.findUnique({ where: { id: params.id } });
    if (!settings) {
      return NextResponse.json({ success: false, error: 'Site settings not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: settings });
  } catch (_error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch site settings' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    if (!isAdminRequest(request)) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    const body = await request.json();
    const data = updateSchema.parse(body);
    const settings = await db.siteSettings.update({ where: { id: params.id }, data });
    return NextResponse.json({ success: true, data: settings });
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: error.errors.map((err) => err.message).join(', ') }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: 'Failed to update site settings' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    if (!isAdminRequest(request)) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    await db.siteSettings.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true, data: { id: params.id } });
  } catch (_error) {
    return NextResponse.json({ success: false, error: 'Failed to delete site settings' }, { status: 500 });
  }
}
