import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  await prisma.hero.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('ChangeMe123!', 10);

  await prisma.user.create({
    data: {
      email: 'admin@datapulse.com',
      passwordHash,
      name: 'DataPulse Admin',
      role: 'admin'
    }
  });

  await prisma.hero.create({
    data: {
      title: 'DataPulse turns analytics into action',
      tagline: 'Real-time insights, automated reporting, and AI-powered alerts for modern SaaS teams.',
      ctaText: 'Start free trial',
      ctaUrl: '/demo',
      screenshotUrl: '/images/hero.jpg'
    }
  });
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
