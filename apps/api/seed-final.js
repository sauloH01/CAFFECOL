const { PrismaClient } = require('@prisma/client');
// Forzamos la carga del .env para asegurar que lea la DATABASE_URL de Neon
require('dotenv').config();

const prisma = new PrismaClient();

async function main() {
  console.log('🚀 Conectando a Neon para siembra maestra...');

  // 1. Asegurar un usuario base
  const user = await prisma.user.upsert({
    where: { email: 'seed@haciendakafe.com' },
    update: {
      firstName: 'Seed',
      lastName: 'Runner'
    },
    create: {
      email: 'seed@haciendakafe.com',
      firstName: 'Seed',
      lastName: 'Runner',
      passwordHash: 'seed-password-not-used',
      role: 'PRODUCER',
      authProvider: 'EMAIL',
      isVerified: true
    }
  });

  // 2. Crear o actualizar productor
  const producer = await prisma.producer.upsert({
    where: { userId: user.id },
    update: {
      farmName: 'Hacienda KAFÉ',
      country: 'Colombia',
      region: 'Antioquia'
    },
    create: {
      userId: user.id,
      farmName: 'Hacienda KAFÉ',
      country: 'Colombia',
      region: 'Antioquia',
      certifications: ['Fair Trade', 'Organic'],
      story: 'Café de especialidad cultivado con prácticas sostenibles desde 1950.',
      photoUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500'
    }
  });

  // 3. Crear producto con todos los campos obligatorios
  const product = await prisma.product.create({
    data: {
      producerId: producer.id,
      name: 'Café Neon Especial',
      description: 'Notas de chocolate y frutos rojos.',
      originCountry: 'Colombia',
      originRegion: 'Antioquia',
      flavorNotes: ['Chocolate', 'Frutos Rojos', 'Caramelo'],
      priceCents: 1990,
      weightGrams: 340,
      stockQuantity: 100,
      isActive: true,
      process: 'WASHED',
      roastLevel: 'MEDIUM',
      scoreSca: 87.5,
      sweetness: 8.5,
      acidity: 7.0,
      body: 8.0,
      bitterness: 2.5,
      aftertaste: 8.2
    }
  });

  console.log('✅ SEED EXITOSO');
  console.log('  Productor:', producer.farmName, '(userId:', producer.userId + ')');
  console.log('  Producto:', product.name, '(id:', product.id + ')');
}

main()
  .catch((e) => {
    console.error('❌ ERROR:', e);
    if (e.message && e.message.includes("Can't reach database")) {
      console.log('👉 Tip: Revisa que tu internet no bloquee el puerto 5432 o intenta desactivar el VPN si tienes uno.');
    }
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });