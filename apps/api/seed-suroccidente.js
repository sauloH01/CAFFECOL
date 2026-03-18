const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seed suroccidente iniciando...');

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@kafe.com' },
    update: { firstName: 'Admin', lastName: 'Kafe' },
    create: {
      email: 'admin@kafe.com',
      passwordHash: 'admin-temp-password',
      firstName: 'Admin',
      lastName: 'Kafe',
      role: 'ADMIN',
      authProvider: 'EMAIL',
      isVerified: true,
    },
  });

  const producer = await prisma.producer.upsert({
    where: { userId: adminUser.id },
    update: {
      farmName: 'Hacienda El Paraíso',
      country: 'Colombia',
      region: 'Suroccidente',
    },
    create: {
      userId: adminUser.id,
      farmName: 'Hacienda El Paraíso',
      country: 'Colombia',
      region: 'Suroccidente',
      certifications: ['Organic', 'Rainforest Alliance'],
      story: 'Café premium del suroccidente colombiano con un perfil de acidez brillante y dulzura natural.',
      photoUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500',
    },
  });

  const products = [
    {
      name: 'Caucano Intenso',
      description: 'Acidez cítrica vibrante con notas de cacao y panela.',
      originCountry: 'Colombia',
      originRegion: 'Cauca - Popayán',
      variety: 'Caturra',
      process: 'WASHED',
      roastLevel: 'MEDIUM',
      flavorNotes: ['Cítrico', 'Chocolate', 'Caramelo'],
      priceCents: 2200,
      weightGrams: 340,
      stockQuantity: 120,
      imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500',
      stripePriceId: 'price_1CaucanoIntenso',
      isActive: true,
      producerId: producer.id,
      scoreSca: 88.5,
      sweetness: 8.2,
      acidity: 8.8,
      body: 7.5,
      bitterness: 2.0,
      aftertaste: 7.9,
    },
    {
      name: 'Nariño Supremo',
      description: 'Cuerpo medio con notas de frutos rojos y caramelo.',
      originCountry: 'Colombia',
      originRegion: 'Nariño - Buesaco',
      variety: 'Typica',
      process: 'NATURAL',
      roastLevel: 'MEDIUM_LIGHT',
      flavorNotes: ['Fresa', 'Mora', 'Chocolate'],
      priceCents: 2450,
      weightGrams: 340,
      stockQuantity: 80,
      imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500',
      stripePriceId: 'price_1NarinoSupremo',
      isActive: true,
      producerId: producer.id,
      scoreSca: 90.2,
      sweetness: 9.0,
      acidity: 9.2,
      body: 7.8,
      bitterness: 1.8,
      aftertaste: 8.6,
    },
    {
      name: 'Huila Pacamara',
      description: 'Textura sedosa, con notas de frutas tropicales y caramelo.',
      originCountry: 'Colombia',
      originRegion: 'Huila - Pitalito',
      variety: 'Pacamara',
      process: 'HONEY',
      roastLevel: 'MEDIUM_DARK',
      flavorNotes: ['Maracuyá', 'Dulce', 'Nuez'],
      priceCents: 2600,
      weightGrams: 340,
      stockQuantity: 90,
      imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500',
      stripePriceId: 'price_1HuilaPacamara',
      isActive: true,
      producerId: producer.id,
      scoreSca: 89.8,
      sweetness: 8.4,
      acidity: 8.3,
      body: 8.6,
      bitterness: 2.2,
      aftertaste: 8.3,
    },
    {
      name: 'Valle Tolima',
      description: 'Notas de miel y frutas maduras, acidez balanceada.',
      originCountry: 'Colombia',
      originRegion: 'Valle del Cauca',
      variety: 'Bourbon',
      process: 'WASHED',
      roastLevel: 'MEDIUM',
      flavorNotes: ['Miel', 'Durazno', 'Almendra'],
      priceCents: 2180,
      weightGrams: 340,
      stockQuantity: 70,
      imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500',
      stripePriceId: 'price_1ValleTolima',
      isActive: true,
      producerId: producer.id,
      scoreSca: 87.3,
      sweetness: 8.1,
      acidity: 7.4,
      body: 7.3,
      bitterness: 1.9,
      aftertaste: 7.8,
    },
    {
      name: 'Popayán Geisha',
      description: 'Fragancia floral, cuerpo ligero y acidez de té negro.',
      originCountry: 'Colombia',
      originRegion: 'Cauca - Popayán',
      variety: 'Geisha',
      process: 'ANAEROBIC',
      roastLevel: 'LIGHT',
      flavorNotes: ['Jazmín', 'Cítrico', 'Té negro'],
      priceCents: 3200,
      weightGrams: 340,
      stockQuantity: 40,
      imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500',
      stripePriceId: 'price_1PopayanGeisha',
      isActive: true,
      producerId: producer.id,
      scoreSca: 92.1,
      sweetness: 9.1,
      acidity: 9.5,
      body: 6.8,
      bitterness: 1.5,
      aftertaste: 8.7,
    },
    {
      name: 'Nariño Chocolate',
      description: 'Notable chocolate oscuro con notas de ciruela y vainilla.',
      originCountry: 'Colombia',
      originRegion: 'Nariño - Buesaco',
      variety: 'Castillo',
      process: 'WET_HULLED',
      roastLevel: 'MEDIUM_DARK',
      flavorNotes: ['Chocolate negro', 'Ciruela', 'Vainilla'],
      priceCents: 2350,
      weightGrams: 340,
      stockQuantity: 85,
      imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500',
      stripePriceId: 'price_1NarinoChocolate',
      isActive: true,
      producerId: producer.id,
      scoreSca: 88.9,
      sweetness: 8.7,
      acidity: 8.0,
      body: 8.1,
      bitterness: 2.1,
      aftertaste: 8.4,
    },
  ];

  for (const item of products) {
    const created = await prisma.product.create({ data: item });
    console.log('  +', created.name);
  }

  const total = await prisma.product.count({ where: { producerId: producer.id } });
  console.log('✅ SEED SUROCCIDENTE COMPLETADO', total, 'productos del productor.');
}

main()
  .catch((error) => {
    console.error('❌ ERROR SEED:', error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });