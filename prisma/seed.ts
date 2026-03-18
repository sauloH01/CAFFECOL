import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();



async function main() {
  console.log('Seed start');

  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.review.deleteMany();
  await prisma.traceabilityRecord.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.productCategory.deleteMany();

  await prisma.category.deleteMany();
  await prisma.product.deleteMany();
  await prisma.producer.deleteMany();
  await prisma.address.deleteMany();
  await prisma.user.deleteMany();

  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@kafe.com',
      passwordHash: 'Admin123!',
      firstName: 'Admin',
      lastName: 'Kafe',
      role: 'ADMIN',
      authProvider: 'EMAIL',
      isVerified: true,
      flavorProfile: { sweetness: 0.8, acidity: 0.6, body: 0.7, bitterness: 0.3 },
    },
  });

  const consumers = [
    { email: 'user1@kafe.com', firstName: 'Sofia', lastName: 'Diaz', flavorProfile: { sweetness: 0.6, acidity: 0.5, body: 0.5, bitterness: 0.2 } },
    { email: 'user2@kafe.com', firstName: 'Mateo', lastName: 'Rojas', flavorProfile: { sweetness: 0.5, acidity: 0.7, body: 0.6, bitterness: 0.2 } },
    { email: 'user3@kafe.com', firstName: 'Carla', lastName: 'Martinez', flavorProfile: { sweetness: 0.7, acidity: 0.6, body: 0.6, bitterness: 0.3 } },
  ];

  const consumerUsers = [];
  for (const consumer of consumers) {
    consumerUsers.push(
      await prisma.user.create({
        data: {
          email: consumer.email,
          passwordHash: 'Consumer123!',
          firstName: consumer.firstName,
          lastName: consumer.lastName,
          role: 'CONSUMER',
          authProvider: 'EMAIL',
          isVerified: true,
          flavorProfile: consumer.flavorProfile,
        },
      }),
    );
  }

  const producerSeeds = [
    {
      email: 'producer.colombia@kafe.com',
      firstName: 'Marcelo',
      lastName: 'Martínez',
      farmName: 'Finca La Esperanza',
      country: 'Colombia',
      region: 'Huila',
      altitudeMasl: 1800,
      latitude: 2.1234,
      longitude: -75.1234,
      certifications: ['Fair Trade', 'Organic'],
      story: 'Cultivo en Huila con tradición y trazabilidad completa de cosecha a taza.',
      photoUrl: 'https://images.unsplash.com/photo-1520946050628-a3a8ff20f3d1',
    },
    {
      email: 'producer.ethiopia@kafe.com',
      firstName: 'Liya',
      lastName: 'Tesfaye',
      farmName: 'Yirgacheffe Cooperative',
      country: 'Ethiopia',
      region: 'Yirgacheffe',
      altitudeMasl: 1900,
      latitude: 6.1234,
      longitude: 38.1234,
      certifications: ['Organic'],
      story: 'Cooperativa dedicada a cafés de procesamiento natural con perfil floral y bergamota.',
      photoUrl: 'https://images.unsplash.com/photo-1534551767196-aaf1e44efdf5',
    },
    {
      email: 'producer.guatemala@kafe.com',
      firstName: 'Carlos',
      lastName: 'Luna',
      farmName: 'Finca El Volcán',
      country: 'Guatemala',
      region: 'Antigua',
      altitudeMasl: 1500,
      latitude: 14.5833,
      longitude: -90.7333,
      certifications: ['Rainforest Alliance'],
      story: 'Café de Antigua con cuerpo y notas a chocolate y especias, en volcanes guatemaltecos.',
      photoUrl: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929',
    },
  ];

  const producerRecords = [];

  for (const p of producerSeeds) {
    const user = await prisma.user.create({
      data: {
        email: p.email,
        passwordHash: 'Producer123!',
        firstName: p.firstName,
        lastName: p.lastName,
        role: 'PRODUCER',
        authProvider: 'EMAIL',
        isVerified: true,
      },
    });

    producerRecords.push(
      await prisma.producer.create({
        data: {
          userId: user.id,
          farmName: p.farmName,
          country: p.country,
          region: p.region,
          altitudeMasl: p.altitudeMasl,
          latitude: p.latitude,
          longitude: p.longitude,
          certifications: p.certifications,
          story: p.story,
          photoUrl: p.photoUrl,
          foundedYear: 2000,
          totalHectares: 23.5,
        },
      }),
    );
  }

  const categories = {
    singleOrigin: await prisma.category.create({ data: { name: 'Single Origin', slug: 'single-origin' } }),
    blend: await prisma.category.create({ data: { name: 'Blend', slug: 'blend' } }),
    espresso: await prisma.category.create({ data: { name: 'Espresso', slug: 'espresso' } }),
    filter: await prisma.category.create({ data: { name: 'Filter', slug: 'filter' } }),
    decaf: await prisma.category.create({ data: { name: 'Decaf', slug: 'decaf' } }),
  };

  const baseProducts = [
    {
      producer: producerRecords[0],
      name: 'Huila Espresso Dark',
      originRegion: 'Huila',
      process: 'WASHED',
      roastLevel: 'MEDIUM_DARK',
      flavorNotes: ['Chocolate', 'Caramel', 'Nuts'],
      scoreSca: 92.1,
      priceCents: 3099,
      variety: 'Caturra',
    },
    {
      producer: producerRecords[0],
      name: 'Huila Sweet Citrus',
      originRegion: 'Huila',
      process: 'HONEY',
      roastLevel: 'MEDIUM_LIGHT',
      flavorNotes: ['Citrus', 'Honey', 'Floral'],
      scoreSca: 90.8,
      priceCents: 2799,
      variety: 'Typica',
    },
    {
      producer: producerRecords[0],
      name: 'Huila Suroccidente Reserve',
      originRegion: 'Huila Suroccidente',
      process: 'WASHED',
      roastLevel: 'MEDIUM',
      flavorNotes: ['Blackberry', 'Dark Chocolate', 'Spice'],
      scoreSca: 93.4,
      priceCents: 3399,
      variety: 'Caturra',
    },
    {
      producer: producerRecords[0],
      name: 'Huila Suroccidente Geisha',
      originRegion: 'Huila Suroccidente',
      process: 'HONEY',
      roastLevel: 'LIGHT',
      flavorNotes: ['Floral', 'Jasmine', 'Peach'],
      scoreSca: 94.3,
      priceCents: 3799,
      variety: 'Geisha',
    },
    {
      producer: producerRecords[1],
      name: 'Yirgacheffe Floral',
      originRegion: 'Yirgacheffe',
      process: 'NATURAL',
      roastLevel: 'LIGHT',
      flavorNotes: ['Jasmine', 'Bergamot', 'Tea'],
      scoreSca: 93.5,
      priceCents: 3399,
      variety: 'Heirloom',
    },
    {
      producer: producerRecords[1],
      name: 'Yirgacheffe Dark Berry',
      originRegion: 'Yirgacheffe',
      process: 'WASHED',
      roastLevel: 'MEDIUM',
      flavorNotes: ['Berry', 'Spice', 'Cocoa'],
      scoreSca: 91.0,
      priceCents: 2999,
      variety: 'Heirloom',
    },
    {
      producer: producerRecords[2],
      name: 'Antigua Volcán',
      originRegion: 'Antigua',
      process: 'WASHED',
      roastLevel: 'MEDIUM',
      flavorNotes: ['Chocolate', 'Cinnamon', 'Nutty'],
      scoreSca: 92.7,
      priceCents: 3199,
      variety: 'Bourbon',
    },
    {
      producer: producerRecords[2],
      name: 'Antigua Red Fruit',
      originRegion: 'Antigua',
      process: 'HONEY',
      roastLevel: 'MEDIUM',
      flavorNotes: ['Red Fruit', 'Caramel', 'Almond'],
      scoreSca: 89.9,
      priceCents: 2599,
      variety: 'Caturra',
    },
  ];

  const products = [];
  for (let i = 0; i < 30; i++) {
    const base = baseProducts[i % baseProducts.length];
    const product = await prisma.product.create({
      data: {
        producerId: base.producer.id,
        name: i < baseProducts.length ? base.name : `Kafe Reserve #${i + 1}`,
        description: i < baseProducts.length ? `${base.name} de ${base.originRegion} con notas de ${base.flavorNotes.join(', ')}` : `Café edición limitada con perfil complejo.`,
        originCountry: base.producer.country,
        originRegion: base.originRegion,
        variety: base.variety,
        process: base.process,
        roastLevel: base.roastLevel,
        flavorNotes: base.flavorNotes,
        scoreSca: Math.min(94, base.scoreSca + ((i % 5) * 0.4)),
        priceCents: Math.min(3499, base.priceCents + (i % 5) * 100),
        weightGrams: 340,
        stockQuantity: 120 + i * 3,
        imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93',
        isActive: true,
        harvestDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * (i * 2)),
        sweetness: 0.45 + ((i % 5) * 0.1),
        acidity: 0.4 + ((i % 5) * 0.1),
        body: 0.5 + ((i % 5) * 0.1),
        bitterness: 0.2 + ((i % 5) * 0.05),
        aftertaste: 0.25 + ((i % 5) * 0.05),
      },
    });

    const category = i % 5 === 0 ? categories.singleOrigin : i % 5 === 1 ? categories.blend : i % 5 === 2 ? categories.espresso : i % 5 === 3 ? categories.filter : categories.decaf;
    await prisma.productCategory.create({ data: { productId: product.id, categoryId: category.id } });
    products.push(product);
  }

  const traceProductSelection = products.slice(0, 10);
  const traceStages = ['HARVESTED', 'PROCESSED', 'EXPORTED', 'IMPORTED', 'ROASTED', 'PACKAGED', 'SHIPPED'];

  for (const product of traceProductSelection) {
    const stepCount = 5 + (product.id.length % 3);
    let eventDate = new Date(Date.now() - 1000 * 60 * 60 * 24 * 40);
    for (let s = 0; s < stepCount; s++) {
      await prisma.traceabilityRecord.create({
        data: {
          productId: product.id,
          stage: traceStages[s],
          description: `${traceStages[s]} completed for ${product.name}`,
          location: `${product.originRegion}, ${product.originCountry}`,
          latitude: 0,
          longitude: 0,
          timestamp: new Date(eventDate.getTime() + s * 1000 * 60 * 60 * 24 * 3),
          blockchainHash: `trace-${product.id}-${s}-${Date.now()}`,
        },
      });
    }
  }

  const reviewMessages = [
    'Excelente balance de sabores y final persistente.',
    'Aroma increíble, retiene su calidad en cafetera de filtro.',
    'Perfil suave y brillante, con notas a frutas rojas.',
    'Ideal para espresso con crema espesa.',
    'Sabor constante y muy aromático.',
    'Buen precio para la calidad premium.',
    'Perfecto para la mañana, muy fácil de preparar.',
    'Muy bien procesado, sin defectos perceptibles.',
    'Recomendado para métodos de preparación manual.',
    'Cuerpo medio, acidez agradable y prolongada.',
    'Excelente opción para obsequio.',
    'Textura cremosa y notas a cacao.',
    'Calidad controlada del productor.',
    'Sabor envolvente con buena intensidad.',
    'Un coffee cake en cada taza.',
  ];

  for (let i = 0; i < 15; i++) {
    const reviewProduct = products[i];
    const reviewUser = consumerUsers[i % consumerUsers.length];
    await prisma.review.create({
      data: {
        userId: reviewUser.id,
        productId: reviewProduct.id,
        rating: 3 + (i % 3),
        comment: reviewMessages[i],
      },
    });
  }

  console.log('Seed complete');
  console.log('Admin:', adminUser.email);
}

main()
  .catch((error) => {
    console.error('Seed error:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
