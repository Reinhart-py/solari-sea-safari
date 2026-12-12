import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Seed the next 21 days with two daily check-in slots.
const TIMES = ['15:00', '16:30'];
const DAYS = 21;

function isoDate(d) {
  return d.toISOString().slice(0, 10);
}

async function main() {
  const today = new Date();
  let created = 0;

  for (let i = 1; i <= DAYS; i++) {
    const day = new Date(today);
    day.setDate(today.getDate() + i);
    const date = isoDate(day);

    for (const time of TIMES) {
      await prisma.slot.upsert({
        where: { date_time: { date, time } },
        update: {},
        create: { date, time, capacity: 40 },
      });
      created++;
    }
  }

  console.log(`Seeded ${created} slots across ${DAYS} days.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
