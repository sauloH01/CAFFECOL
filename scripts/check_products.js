const { PrismaClient } = require('@prisma/client');

(async () => {
  const prisma = new PrismaClient();
  await prisma.$connect();
  const count = await prisma.product.count();
  const items = await prisma.product.findMany({ take: 10 });
  console.log('count', count);
  console.log(items.map(i => i.name));
  await prisma.$disconnect();
})();