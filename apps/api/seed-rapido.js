const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Sembrando datos en Neon...');
  const p = await prisma.product.create({
    data: {
      name: 'Café de Especialidad',
      description: 'El mejor café del mundo, directo de Neon.',
      price: 12.50,
      stock: 100,
      image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500',
      isActive: true
    }
  });
  console.log('✅ Producto creado con ID:', p.id);
}

main().catch(console.error).finally(() => prisma.$disconnect());