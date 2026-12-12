import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { bookingRef } from '@/lib/stripe';
import { SITE } from '@/lib/site';

export const dynamic = 'force-dynamic';

// POST /api/bookings — create a PENDING booking (payment happens after, via /api/payments/intent)
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });

  const { slotId, adults, children, name, email, phone, country, requests } = body as Record<string, unknown>;
  const adultsN = Number(adults), childrenN = Number(children || 0);

  if (!slotId || !name || !email || !phone) {
    return NextResponse.json({ error: 'Missing required fields: slotId, name, email, phone.' }, { status: 400 });
  }
  if (!Number.isInteger(adultsN) || adultsN < 1 || adultsN > 20 || childrenN < 0 || childrenN > 10) {
    return NextResponse.json({ error: 'Invalid guest numbers.' }, { status: 400 });
  }
  if (!/^\S+@\S+\.\S+$/.test(String(email))) {
    return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
  }

  // capacity check inside a transaction to prevent overbooking
  try {
    const booking = await prisma.$transaction(async tx => {
      const slot = await tx.slot.findUnique({ where: { id: String(slotId) } });
      if (!slot) throw new Error('SLOT_NOT_FOUND');
      const count = await tx.booking.count({
        where: { slotId: slot.id, status: { in: ['PENDING', 'CONFIRMED'] } },
      });
      if (count + adultsN + childrenN > slot.capacity) throw new Error('SLOT_FULL');
      return tx.booking.create({
        data: {
          ref: bookingRef(),
          slotId: slot.id,
          date: slot.date,
          time: slot.time,
          adults: adultsN,
          children: childrenN,
          totalAmount: SITE.experience.price * (adultsN + childrenN),
          name: String(name).slice(0, 120),
          email: String(email).slice(0, 120),
          phone: String(phone).slice(0, 40),
          country: country ? String(country).slice(0, 60) : null,
          requests: requests ? String(requests).slice(0, 1000) : null,
        },
      });
    });
    return NextResponse.json({ booking: { ref: booking.ref, total: booking.totalAmount, currency: booking.currency } });
  } catch (e) {
    const msg = e instanceof Error ? e.message : '';
    if (msg === 'SLOT_NOT_FOUND') return NextResponse.json({ error: 'Selected time slot was not found.' }, { status: 404 });
    if (msg === 'SLOT_FULL') return NextResponse.json({ error: 'Sorry, this time slot just sold out. Please pick another time.' }, { status: 409 });
    throw e;
  }
}
