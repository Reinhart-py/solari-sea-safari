import { NextRequest, NextResponse } from 'next/server';
import { getDB, rowId } from '@/lib/db';
import { bookingRef } from '@/lib/stripe';
import { SITE } from '@/lib/site';

export const runtime = 'edge';
export const dynamic = 'force-dynamic';

// POST /api/bookings — create a PENDING booking.
// The capacity check and insert run in one atomic statement, so a slot
// cannot be overbooked even without an interactive transaction.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });

  const { slotId, adults, children, name, email, phone, country, requests } = body as Record<string, unknown>;
  const adultsN = Number(adults);
  const childrenN = Number(children || 0);
  const guests = adultsN + childrenN;

  if (!slotId || !name || !email || !phone) {
    return NextResponse.json({ error: 'Missing required fields: slotId, name, email, phone.' }, { status: 400 });
  }
  if (!Number.isInteger(adultsN) || adultsN < 1 || adultsN > 20 || childrenN < 0 || childrenN > 10) {
    return NextResponse.json({ error: 'Invalid guest numbers.' }, { status: 400 });
  }
  if (!/^\S+@\S+\.\S+$/.test(String(email))) {
    return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
  }

  const db = getDB();

  const slot = await db.prepare('SELECT id FROM Slot WHERE id = ?1').bind(String(slotId)).first();
  if (!slot) return NextResponse.json({ error: 'Selected time slot was not found.' }, { status: 404 });

  const id = rowId('bk');
  const ref = bookingRef();
  const total = SITE.experience.price * guests;

  const res = await db
    .prepare(
      `INSERT INTO Booking (id, ref, date, time, adults, children, totalAmount, name, email, phone, country, requests, slotId)
       SELECT ?1, ?2, s.date, s.time, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, s.id
       FROM Slot s
       WHERE s.id = ?11
         AND (s.capacity - COALESCE(
               (SELECT SUM(adults + children) FROM Booking
                WHERE slotId = s.id AND status IN ('PENDING','CONFIRMED')), 0)) >= ?12`,
    )
    .bind(
      id,
      ref,
      adultsN,
      childrenN,
      total,
      String(name).slice(0, 120),
      String(email).slice(0, 120),
      String(phone).slice(0, 40),
      country ? String(country).slice(0, 60) : null,
      requests ? String(requests).slice(0, 1000) : null,
      String(slotId),
      guests,
    )
    .run();

  if (!res.meta.changes) {
    return NextResponse.json(
      { error: 'Sorry, this time slot just sold out. Please pick another time.' },
      { status: 409 },
    );
  }

  return NextResponse.json({ booking: { ref, total, currency: 'AED' } });
}
