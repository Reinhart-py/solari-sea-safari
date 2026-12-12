import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

// POST /api/enquiries — store a contact or support message.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });

  const { type, name, email, phone, bookingRef, message } = body as Record<string, unknown>;

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Name, email and message are required.' }, { status: 400 });
  }
  if (!/^\S+@\S+\.\S+$/.test(String(email))) {
    return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
  }

  await prisma.enquiry.create({
    data: {
      type: ['GENERAL', 'BOOKING', 'COMPLAINT'].includes(String(type)) ? String(type) : 'GENERAL',
      name: String(name).slice(0, 120),
      email: String(email).slice(0, 120),
      phone: phone ? String(phone).slice(0, 40) : null,
      bookingRef: bookingRef ? String(bookingRef).slice(0, 40) : null,
      message: String(message).slice(0, 2000),
    },
  });

  return NextResponse.json({ ok: true });
}
