import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

// GET /api/slots — upcoming slots with remaining capacity.
export async function GET() {
  const today = new Date().toISOString().slice(0, 10);

  const slots = await prisma.slot.findMany({
    where: { date: { gte: today } },
    orderBy: [{ date: 'asc' }, { time: 'asc' }],
    include: {
      bookings: { where: { status: { in: ['PENDING', 'CONFIRMED'] } }, select: { adults: true, children: true } },
    },
  });

  const data = slots.map((s) => {
    const taken = s.bookings.reduce((n, b) => n + b.adults + b.children, 0);
    return { id: s.id, date: s.date, time: s.time, remaining: Math.max(0, s.capacity - taken) };
  });

  return NextResponse.json({ slots: data });
}
