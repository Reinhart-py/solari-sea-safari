import { NextRequest, NextResponse } from 'next/server';
import { getDB, rowId } from '@/lib/db';

export const runtime = 'edge';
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

  const db = getDB();
  const kind = ['GENERAL', 'BOOKING', 'COMPLAINT'].includes(String(type)) ? String(type) : 'GENERAL';

  await db
    .prepare(
      `INSERT INTO Enquiry (id, type, name, email, phone, bookingRef, message)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)`,
    )
    .bind(
      rowId('eq'),
      kind,
      String(name).slice(0, 120),
      String(email).slice(0, 120),
      phone ? String(phone).slice(0, 40) : null,
      bookingRef ? String(bookingRef).slice(0, 40) : null,
      String(message).slice(0, 2000),
    )
    .run();

  return NextResponse.json({ ok: true });
}
