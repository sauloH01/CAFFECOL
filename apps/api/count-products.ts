import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const count = await prisma.product.count();
  console.log('products:', count);
  const first = await prisma.product.findFirst({ include: { producer: true } });
  console.log('first:', first ? { id: first.id, name: first.name, producer: first.producer?.farmName } : null);
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
