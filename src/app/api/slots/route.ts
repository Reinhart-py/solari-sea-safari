import { NextResponse } from 'next/server';
import { getDB } from '@/lib/db';

export const runtime = 'edge';
export const dynamic = 'force-dynamic';

type SlotRow = { id: string; date: string; time: string; remaining: number };

// GET /api/slots — upcoming slots with remaining capacity.
export async function GET() {
  const db = getDB();
  const today = new Date().toISOString().slice(0, 10);

  const { results } = await db
    .prepare(
      `SELECT s.id, s.date, s.time,
              s.capacity - COALESCE(
                (SELECT SUM(b.adults + b.children) FROM Booking b
                 WHERE b.slotId = s.id AND b.status IN ('PENDING','CONFIRMED')), 0) AS remaining
       FROM Slot s
       WHERE s.date >= ?1
       ORDER BY s.date ASC, s.time ASC`,
    )
    .bind(today)
    .all<SlotRow>();

  const slots = (results ?? []).map((r) => ({
    id: r.id,
    date: r.date,
    time: r.time,
    remaining: Math.max(0, Number(r.remaining)),
  }));

  return NextResponse.json({ slots });
}
