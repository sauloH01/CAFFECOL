require('dotenv/config');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const count = await prisma.product.count();
  console.log('count', count);
  const first = await prisma.product.findFirst({include: { producer: true }});
  console.log('first', first ? first.name : 'none');
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error('error', e);
  prisma.$disconnect();
  process.exit(1);
});
