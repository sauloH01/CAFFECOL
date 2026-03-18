"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Seeding database...');
    await prisma.userEvent.deleteMany();
    await prisma.referral.deleteMany();
    await prisma.review.deleteMany();
    await prisma.traceabilityRecord.deleteMany();
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.cartItem.deleteMany();
    await prisma.subscription.deleteMany();
    await prisma.productCategory.deleteMany();
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();
    await prisma.producer.deleteMany();
    await prisma.address.deleteMany();
    await prisma.user.deleteMany();
    const hash = await bcrypt.hash('Admin123!', 10);
    const userHash = await bcrypt.hash('User123!', 10);
    const admin = await prisma.user.create({
        data: {
            email: 'admin@kafe.com',
            passwordHash: hash,
            firstName: 'Admin',
            lastName: 'KAFÉ',
            role: client_1.UserRole.ADMIN,
            authProvider: client_1.AuthProvider.EMAIL,
            isVerified: true,
        },
    });
    const consumer1 = await prisma.user.create({
        data: {
            email: 'maria@test.com',
            passwordHash: userHash,
            firstName: 'María',
            lastName: 'García',
            role: client_1.UserRole.CONSUMER,
            authProvider: client_1.AuthProvider.EMAIL,
            isVerified: true,
            flavorProfile: {
                sweetness: 0.8,
                acidity: 0.6,
                body: 0.7,
                bitterness: 0.3,
                preferredOrigins: ['Colombia', 'Guatemala'],
                preferredProcesses: ['Washed', 'Honey'],
                preferredRoast: 'Medium',
                flavorNotesLiked: ['chocolate', 'caramel', 'nuts'],
            },
        },
    });
    const consumer2 = await prisma.user.create({
        data: {
            email: 'carlos@test.com',
            passwordHash: userHash,
            firstName: 'Carlos',
            lastName: 'López',
            role: client_1.UserRole.CONSUMER,
            authProvider: client_1.AuthProvider.EMAIL,
            isVerified: true,
        },
    });
    const consumer3 = await prisma.user.create({
        data: {
            email: 'ana@test.com',
            passwordHash: userHash,
            firstName: 'Ana',
            lastName: 'Martínez',
            role: client_1.UserRole.CONSUMER,
            authProvider: client_1.AuthProvider.EMAIL,
            isVerified: true,
        },
    });
    const producerUser1 = await prisma.user.create({
        data: {
            email: 'juan@fincaesperanza.com',
            passwordHash: userHash,
            firstName: 'Juan Carlos',
            lastName: 'Hernández',
            role: client_1.UserRole.PRODUCER,
            authProvider: client_1.AuthProvider.EMAIL,
            isVerified: true,
        },
    });
    const producerUser2 = await prisma.user.create({
        data: {
            email: 'abebe@yirgacheffe.com',
            passwordHash: userHash,
            firstName: 'Abebe',
            lastName: 'Tadesse',
            role: client_1.UserRole.PRODUCER,
            authProvider: client_1.AuthProvider.EMAIL,
            isVerified: true,
        },
    });
    const producerUser3 = await prisma.user.create({
        data: {
            email: 'pedro@fincavolcan.com',
            passwordHash: userHash,
            firstName: 'Pedro',
            lastName: 'Ramírez',
            role: client_1.UserRole.PRODUCER,
            authProvider: client_1.AuthProvider.EMAIL,
            isVerified: true,
        },
    });
    const producer1 = await prisma.producer.create({
        data: {
            userId: producerUser1.id,
            farmName: 'Finca La Esperanza',
            country: 'Colombia',
            region: 'Huila',
            altitudeMasl: 1800,
            latitude: 2.0469,
            longitude: -75.6904,
            certifications: ['Fair Trade', 'Organic', 'Rainforest Alliance'],
            story: 'Tres generaciones de la familia Hernández han cultivado café en las montañas de Huila. Juan Carlos heredó la pasión de su abuelo y hoy produce algunos de los mejores micro-lotes de Colombia, enfocándose en variedades Bourbon y Caturra procesadas con métodos que resaltan la dulzura natural del grano.',
            photoUrl: 'https://images.unsplash.com/photo-1524350876685-274059332603?w=400',
            foundedYear: 1968,
            totalHectares: 12.5,
        },
    });
    const producer2 = await prisma.producer.create({
        data: {
            userId: producerUser2.id,
            farmName: 'Yirgacheffe Cooperative',
            country: 'Ethiopia',
            region: 'Yirgacheffe',
            altitudeMasl: 1900,
            latitude: 6.1628,
            longitude: 38.2074,
            certifications: ['Organic', 'Fair Trade'],
            story: 'La cooperativa Yirgacheffe reúne a más de 300 familias productoras en la cuna del café. Abebe lidera el programa de calidad que ha llevado a sus cafés naturales a ganar múltiples premios internacionales. Cada cereza es seleccionada a mano y secada al sol en camas elevadas.',
            photoUrl: 'https://images.unsplash.com/photo-1611070960720-61fe2fbe5ad8?w=400',
            foundedYear: 1985,
            totalHectares: 45.0,
        },
    });
    const producer3 = await prisma.producer.create({
        data: {
            userId: producerUser3.id,
            farmName: 'Finca El Volcán',
            country: 'Guatemala',
            region: 'Antigua',
            altitudeMasl: 1500,
            latitude: 14.5586,
            longitude: -90.7295,
            certifications: ['Rainforest Alliance'],
            story: 'Ubicada en las faldas del volcán Agua, Finca El Volcán aprovecha los suelos volcánicos ricos en minerales para producir cafés con un carácter único. Pedro combina técnicas ancestrales con innovación en el procesamiento para crear perfiles de sabor complejos y elegantes.',
            photoUrl: 'https://images.unsplash.com/photo-1599639668273-cee104a3b67c?w=400',
            foundedYear: 1952,
            totalHectares: 18.0,
        },
    });
    const categories = await Promise.all([
        prisma.category.create({ data: { name: 'Single Origin', slug: 'single-origin' } }),
        prisma.category.create({ data: { name: 'Blend', slug: 'blend' } }),
        prisma.category.create({ data: { name: 'Espresso', slug: 'espresso' } }),
        prisma.category.create({ data: { name: 'Filter', slug: 'filter' } }),
        prisma.category.create({ data: { name: 'Decaf', slug: 'decaf' } }),
    ]);
    const coffeeData = [
        { name: 'Huila Supremo', desc: 'Un café excepcional con notas de chocolate negro y cereza madura. Cuerpo sedoso con un final dulce y prolongado.', producer: producer1, origin: 'Colombia', region: 'Huila', variety: 'Bourbon', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.MEDIUM, notes: ['chocolate', 'cherry', 'brown sugar'], sca: 90, price: 2499, sweet: 0.8, acid: 0.6, body: 0.7, bitter: 0.3, after: 0.7 },
        { name: 'Esperanza Natural', desc: 'Procesado naturalmente bajo el sol de Huila. Explosión de frutas tropicales con dulzura de miel.', producer: producer1, origin: 'Colombia', region: 'Huila', variety: 'Caturra', process: client_1.ProcessMethod.NATURAL, roast: client_1.RoastLevel.LIGHT, notes: ['tropical fruit', 'honey', 'jasmine'], sca: 92, price: 2899, sweet: 0.9, acid: 0.7, body: 0.6, bitter: 0.2, after: 0.8 },
        { name: 'Colombian Dark Roast', desc: 'Tueste oscuro intenso. Notas de cacao amargo y nueces tostadas. Ideal para espresso.', producer: producer1, origin: 'Colombia', region: 'Huila', variety: 'Castillo', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.DARK, notes: ['dark cocoa', 'roasted nuts', 'molasses'], sca: 85, price: 1999, sweet: 0.5, acid: 0.3, body: 0.9, bitter: 0.7, after: 0.6 },
        { name: 'Huila Honey Process', desc: 'Procesamiento honey que resalta la dulzura inherente del grano con notas de caramelo y manzana verde.', producer: producer1, origin: 'Colombia', region: 'Huila', variety: 'Pink Bourbon', process: client_1.ProcessMethod.HONEY, roast: client_1.RoastLevel.MEDIUM_LIGHT, notes: ['caramel', 'green apple', 'butterscotch'], sca: 91, price: 2799, sweet: 0.85, acid: 0.65, body: 0.65, bitter: 0.25, after: 0.75 },
        { name: 'Esperanza Geisha', desc: 'La joya de la finca. Variedad Geisha con aromas florales extraordinarios y acidez brillante.', producer: producer1, origin: 'Colombia', region: 'Huila', variety: 'Geisha', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.LIGHT, notes: ['jasmine', 'bergamot', 'peach', 'honey'], sca: 94, price: 3499, sweet: 0.75, acid: 0.9, body: 0.5, bitter: 0.15, after: 0.9 },
        { name: 'Caturra Red Honey', desc: 'Micro-lote especial con procesamiento red honey. Dulzura intensa y cuerpo aterciopelado.', producer: producer1, origin: 'Colombia', region: 'Huila', variety: 'Caturra', process: client_1.ProcessMethod.HONEY, roast: client_1.RoastLevel.MEDIUM, notes: ['red berries', 'vanilla', 'cinnamon'], sca: 89, price: 2599, sweet: 0.82, acid: 0.55, body: 0.72, bitter: 0.28, after: 0.7 },
        { name: 'La Esperanza Blend', desc: 'Mezcla armoniosa de Bourbon y Caturra. Equilibrado, versátil y perfecto para cada día.', producer: producer1, origin: 'Colombia', region: 'Huila', variety: 'Bourbon/Caturra', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.MEDIUM, notes: ['chocolate', 'nuts', 'citrus'], sca: 86, price: 1899, sweet: 0.7, acid: 0.5, body: 0.7, bitter: 0.35, after: 0.6 },
        { name: 'Anaerobic Fermentation', desc: 'Fermentación anaeróbica experimental. Sabores intensos de vino tinto y frutas del bosque.', producer: producer1, origin: 'Colombia', region: 'Huila', variety: 'Bourbon', process: client_1.ProcessMethod.ANAEROBIC, roast: client_1.RoastLevel.MEDIUM_LIGHT, notes: ['red wine', 'blueberry', 'dark chocolate'], sca: 93, price: 3199, sweet: 0.78, acid: 0.75, body: 0.68, bitter: 0.22, after: 0.85 },
        { name: 'Colombia Decaf Mountain Water', desc: 'Descafeinado con proceso de agua de montaña. Mantiene la dulzura y el cuerpo del café original.', producer: producer1, origin: 'Colombia', region: 'Huila', variety: 'Caturra', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.MEDIUM, notes: ['milk chocolate', 'caramel', 'almond'], sca: 84, price: 2299, sweet: 0.75, acid: 0.4, body: 0.65, bitter: 0.3, after: 0.5 },
        { name: 'Espresso La Esperanza', desc: 'Tueste especial para espresso. Crema dorada, cuerpo robusto y notas de chocolate con leche.', producer: producer1, origin: 'Colombia', region: 'Huila', variety: 'Castillo', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.MEDIUM_DARK, notes: ['milk chocolate', 'toffee', 'hazelnut'], sca: 87, price: 2199, sweet: 0.65, acid: 0.35, body: 0.85, bitter: 0.45, after: 0.65 },
        { name: 'Yirgacheffe Classic', desc: 'El café que definió el terroir etíope. Floral, cítrico y elegante con acidez tipo té.', producer: producer2, origin: 'Ethiopia', region: 'Yirgacheffe', variety: 'Heirloom', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.LIGHT, notes: ['lemon', 'jasmine', 'earl grey', 'bergamot'], sca: 92, price: 2799, sweet: 0.65, acid: 0.9, body: 0.45, bitter: 0.15, after: 0.85 },
        { name: 'Ethiopian Natural Sun-Dried', desc: 'Secado al sol en camas elevadas. Explosión de blueberry y fresa con dulzura de chocolate.', producer: producer2, origin: 'Ethiopia', region: 'Yirgacheffe', variety: 'Heirloom', process: client_1.ProcessMethod.NATURAL, roast: client_1.RoastLevel.LIGHT, notes: ['blueberry', 'strawberry', 'dark chocolate', 'wine'], sca: 93, price: 3099, sweet: 0.85, acid: 0.8, body: 0.55, bitter: 0.18, after: 0.88 },
        { name: 'Sidamo Cooperative', desc: 'De la región de Sidamo. Dulzura de miel de acacia y notas de melocotón maduro.', producer: producer2, origin: 'Ethiopia', region: 'Sidamo', variety: 'Heirloom', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.MEDIUM_LIGHT, notes: ['peach', 'acacia honey', 'tea rose'], sca: 90, price: 2699, sweet: 0.78, acid: 0.75, body: 0.5, bitter: 0.2, after: 0.8 },
        { name: 'Guji Highland', desc: 'Café de las tierras altas de Guji. Complejo con notas de fruta de la pasión y cacao.', producer: producer2, origin: 'Ethiopia', region: 'Guji', variety: 'Heirloom', process: client_1.ProcessMethod.NATURAL, roast: client_1.RoastLevel.MEDIUM_LIGHT, notes: ['passion fruit', 'cocoa', 'mango', 'floral'], sca: 91, price: 2899, sweet: 0.82, acid: 0.78, body: 0.52, bitter: 0.2, after: 0.82 },
        { name: 'Ethiopia Dark Roast', desc: 'Tueste oscuro que transforma los granos etíopes en una experiencia intensa de cacao y especias.', producer: producer2, origin: 'Ethiopia', region: 'Yirgacheffe', variety: 'Heirloom', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.DARK, notes: ['dark cocoa', 'spice', 'brown sugar'], sca: 86, price: 2199, sweet: 0.55, acid: 0.35, body: 0.82, bitter: 0.6, after: 0.55 },
        { name: 'Yirgacheffe Honey', desc: 'Procesamiento honey que añade cuerpo y dulzura al clásico perfil floral etíope.', producer: producer2, origin: 'Ethiopia', region: 'Yirgacheffe', variety: 'Heirloom', process: client_1.ProcessMethod.HONEY, roast: client_1.RoastLevel.MEDIUM, notes: ['honey', 'apricot', 'lavender', 'milk chocolate'], sca: 90, price: 2799, sweet: 0.82, acid: 0.7, body: 0.6, bitter: 0.22, after: 0.78 },
        { name: 'Limu Washed', desc: 'De la región de Limu. Limpio, brillante con notas de lima y menta fresca.', producer: producer2, origin: 'Ethiopia', region: 'Limu', variety: 'Heirloom', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.LIGHT, notes: ['lime', 'mint', 'white tea', 'sugar cane'], sca: 88, price: 2499, sweet: 0.7, acid: 0.85, body: 0.4, bitter: 0.15, after: 0.75 },
        { name: 'Harrar Bold', desc: 'Del este de Etiopía. Salvaje y complejo con notas de mora y especias exóticas.', producer: producer2, origin: 'Ethiopia', region: 'Harrar', variety: 'Heirloom', process: client_1.ProcessMethod.NATURAL, roast: client_1.RoastLevel.MEDIUM, notes: ['blackberry', 'cardamom', 'dried fig'], sca: 89, price: 2599, sweet: 0.72, acid: 0.65, body: 0.7, bitter: 0.3, after: 0.72 },
        { name: 'Ethiopia Espresso Blend', desc: 'Blend especial de granos etíopes para espresso. Crema abundante y sabor a frutas y chocolate.', producer: producer2, origin: 'Ethiopia', region: 'Yirgacheffe/Sidamo', variety: 'Heirloom', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.MEDIUM_DARK, notes: ['berry', 'chocolate', 'caramel cream'], sca: 87, price: 2399, sweet: 0.68, acid: 0.5, body: 0.75, bitter: 0.4, after: 0.65 },
        { name: 'Yirgacheffe Decaf', desc: 'Descafeinado con proceso suizo de agua. Mantiene las notas florales y cítricas características.', producer: producer2, origin: 'Ethiopia', region: 'Yirgacheffe', variety: 'Heirloom', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.MEDIUM_LIGHT, notes: ['lemon zest', 'chamomile', 'honey'], sca: 85, price: 2599, sweet: 0.72, acid: 0.7, body: 0.42, bitter: 0.18, after: 0.6 },
        { name: 'Antigua Volcánico', desc: 'Café cultivado en suelos volcánicos ricos. Cuerpo completo con dulzura de caramelo y especias.', producer: producer3, origin: 'Guatemala', region: 'Antigua', variety: 'Bourbon', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.MEDIUM, notes: ['caramel', 'cinnamon', 'orange', 'cocoa'], sca: 90, price: 2599, sweet: 0.75, acid: 0.6, body: 0.78, bitter: 0.35, after: 0.75 },
        { name: 'Guatemala Honey', desc: 'Procesamiento honey bajo el sol volcánico. Dulzura envolvente con notas de manzana horneada.', producer: producer3, origin: 'Guatemala', region: 'Antigua', variety: 'Caturra', process: client_1.ProcessMethod.HONEY, roast: client_1.RoastLevel.MEDIUM_LIGHT, notes: ['baked apple', 'maple syrup', 'toffee'], sca: 89, price: 2699, sweet: 0.85, acid: 0.55, body: 0.68, bitter: 0.25, after: 0.72 },
        { name: 'El Volcán Dark', desc: 'Tueste oscuro de altura. Intenso con notas de chocolate amargo, nuez moscada y tabaco dulce.', producer: producer3, origin: 'Guatemala', region: 'Antigua', variety: 'Bourbon', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.DARK, notes: ['dark chocolate', 'nutmeg', 'sweet tobacco'], sca: 86, price: 2099, sweet: 0.5, acid: 0.3, body: 0.88, bitter: 0.6, after: 0.58 },
        { name: 'Antigua Natural', desc: 'Natural guatemalteco con notas de cereza, chocolate con leche y vainilla.', producer: producer3, origin: 'Guatemala', region: 'Antigua', variety: 'Bourbon', process: client_1.ProcessMethod.NATURAL, roast: client_1.RoastLevel.MEDIUM, notes: ['cherry', 'milk chocolate', 'vanilla'], sca: 88, price: 2499, sweet: 0.78, acid: 0.5, body: 0.72, bitter: 0.3, after: 0.7 },
        { name: 'Pacamara Reserve', desc: 'Variedad Pacamara exclusiva. Granos grandes con complejidad extraordinaria y acidez jugosa.', producer: producer3, origin: 'Guatemala', region: 'Antigua', variety: 'Pacamara', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.LIGHT, notes: ['grapefruit', 'floral', 'stone fruit', 'brown sugar'], sca: 93, price: 3299, sweet: 0.72, acid: 0.88, body: 0.55, bitter: 0.18, after: 0.88 },
        { name: 'Guatemala Espresso', desc: 'Mezcla volcánica para espresso. Crema densa, cuerpo robusto y retrogusto de caramelo.', producer: producer3, origin: 'Guatemala', region: 'Antigua', variety: 'Caturra/Bourbon', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.MEDIUM_DARK, notes: ['caramel', 'hazelnut', 'dark chocolate'], sca: 87, price: 2299, sweet: 0.62, acid: 0.4, body: 0.82, bitter: 0.45, after: 0.62 },
        { name: 'Volcán Anaerobic', desc: 'Fermentación anaeróbica experimental en la finca. Perfil único con notas de vino y frutas tropicales.', producer: producer3, origin: 'Guatemala', region: 'Antigua', variety: 'Bourbon', process: client_1.ProcessMethod.ANAEROBIC, roast: client_1.RoastLevel.MEDIUM_LIGHT, notes: ['tropical fruit', 'wine', 'cocoa nibs', 'jasmine'], sca: 92, price: 3199, sweet: 0.8, acid: 0.72, body: 0.62, bitter: 0.2, after: 0.85 },
        { name: 'Finca El Volcán Blend', desc: 'Blend signature de la finca. Equilibrado para todos los métodos de preparación.', producer: producer3, origin: 'Guatemala', region: 'Antigua', variety: 'Bourbon/Caturra', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.MEDIUM, notes: ['chocolate', 'orange peel', 'almond'], sca: 86, price: 1999, sweet: 0.7, acid: 0.55, body: 0.7, bitter: 0.35, after: 0.62 },
        { name: 'Guatemala Decaf Swiss Water', desc: 'Descafeinado con proceso suizo de agua. Cuerpo suave y notas de chocolate con leche.', producer: producer3, origin: 'Guatemala', region: 'Antigua', variety: 'Bourbon', process: client_1.ProcessMethod.WASHED, roast: client_1.RoastLevel.MEDIUM, notes: ['milk chocolate', 'walnut', 'caramel'], sca: 83, price: 2399, sweet: 0.7, acid: 0.38, body: 0.62, bitter: 0.32, after: 0.5 },
        { name: 'Antigua Cold Brew Blend', desc: 'Mezcla diseñada para cold brew. Notas de chocolate intenso y cereza que brillan en frío.', producer: producer3, origin: 'Guatemala', region: 'Antigua', variety: 'Bourbon', process: client_1.ProcessMethod.NATURAL, roast: client_1.RoastLevel.MEDIUM_DARK, notes: ['dark chocolate', 'cherry', 'brown sugar', 'vanilla'], sca: 85, price: 2199, sweet: 0.72, acid: 0.42, body: 0.8, bitter: 0.42, after: 0.6 },
    ];
    const products = [];
    for (const c of coffeeData) {
        const product = await prisma.product.create({
            data: {
                producerId: c.producer.id,
                name: c.name,
                description: c.desc,
                originCountry: c.origin,
                originRegion: c.region,
                variety: c.variety,
                process: c.process,
                roastLevel: c.roast,
                flavorNotes: c.notes,
                scoreSca: c.sca,
                priceCents: c.price,
                weightGrams: 340,
                stockQuantity: Math.floor(Math.random() * 100) + 20,
                imageUrl: `https://images.unsplash.com/photo-${['1447933601403-56dc6715e3b0', '1559056199-641a0ac8b55e', '1497935586351-b67a49e012bf', '1514432324607-273f639310d0', '1504630083234-14187a9bebf8', '1442512595331-e89e73853f31'][Math.floor(Math.random() * 6)]}?w=400&h=400&fit=crop`,
                isActive: true,
                harvestDate: new Date('2025-01-15'),
                sweetness: c.sweet,
                acidity: c.acid,
                body: c.body,
                bitterness: c.bitter,
                aftertaste: c.after,
            },
        });
        products.push(product);
    }
    for (let i = 0; i < products.length; i++) {
        await prisma.productCategory.create({
            data: { productId: products[i].id, categoryId: categories[0].id },
        });
        const roast = coffeeData[i].roast;
        if (roast === client_1.RoastLevel.MEDIUM_DARK || roast === client_1.RoastLevel.DARK) {
            await prisma.productCategory.create({
                data: { productId: products[i].id, categoryId: categories[2].id },
            });
        }
        if (roast === client_1.RoastLevel.LIGHT || roast === client_1.RoastLevel.MEDIUM_LIGHT) {
            await prisma.productCategory.create({
                data: { productId: products[i].id, categoryId: categories[3].id },
            });
        }
        if (coffeeData[i].name.includes('Decaf')) {
            await prisma.productCategory.create({
                data: { productId: products[i].id, categoryId: categories[4].id },
            });
        }
        if (coffeeData[i].name.includes('Blend')) {
            await prisma.productCategory.create({
                data: { productId: products[i].id, categoryId: categories[1].id },
            });
        }
    }
    const stages = [
        { stage: client_1.TraceabilityStage.HARVESTED, desc: 'Cerezas de café recolectadas a mano, seleccionando solo las maduras.', offset: 0 },
        { stage: client_1.TraceabilityStage.PROCESSED, desc: 'Granos procesados y secados siguiendo el método indicado.', offset: 3 },
        { stage: client_1.TraceabilityStage.EXPORTED, desc: 'Lote inspeccionado, embalado y exportado desde el país de origen.', offset: 15 },
        { stage: client_1.TraceabilityStage.IMPORTED, desc: 'Recibido en puerto de destino. Control de calidad aprobado.', offset: 30 },
        { stage: client_1.TraceabilityStage.ROASTED, desc: 'Tostado artesanalmente en lotes pequeños para máxima frescura.', offset: 35 },
        { stage: client_1.TraceabilityStage.SHIPPED, desc: 'Empacado y enviado directamente al consumidor.', offset: 37 },
    ];
    const locations = {
        'Huila, Colombia': { lat: 2.0469, lng: -75.6904 },
        'Yirgacheffe, Ethiopia': { lat: 6.1628, lng: 38.2074 },
        'Antigua, Guatemala': { lat: 14.5586, lng: -90.7295 },
        'Bogotá, Colombia': { lat: 4.711, lng: -74.0721 },
        'Addis Ababa, Ethiopia': { lat: 9.0054, lng: 38.7636 },
        'Guatemala City': { lat: 14.6349, lng: -90.5069 },
        'Miami, USA': { lat: 25.7617, lng: -80.1918 },
        'Brooklyn, NY': { lat: 40.6782, lng: -73.9442 },
    };
    for (let i = 0; i < 10; i++) {
        const product = products[i];
        const origin = coffeeData[i].origin;
        const originLoc = origin === 'Colombia' ? 'Huila, Colombia' : origin === 'Ethiopia' ? 'Yirgacheffe, Ethiopia' : 'Antigua, Guatemala';
        const exportLoc = origin === 'Colombia' ? 'Bogotá, Colombia' : origin === 'Ethiopia' ? 'Addis Ababa, Ethiopia' : 'Guatemala City';
        const stageLocations = [originLoc, originLoc, exportLoc, 'Miami, USA', 'Brooklyn, NY', 'Brooklyn, NY'];
        for (let j = 0; j < stages.length; j++) {
            const loc = stageLocations[j];
            const coords = locations[loc];
            const baseDate = new Date('2025-01-15');
            baseDate.setDate(baseDate.getDate() + stages[j].offset);
            await prisma.traceabilityRecord.create({
                data: {
                    productId: product.id,
                    stage: stages[j].stage,
                    description: stages[j].desc,
                    location: loc,
                    latitude: coords.lat,
                    longitude: coords.lng,
                    timestamp: baseDate,
                    blockchainHash: `0x${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`,
                },
            });
        }
    }
    const reviewData = [
        { user: consumer1.id, rating: 5, comment: '¡Increíble! Las notas de chocolate son espectaculares. Se nota la calidad desde el primer sorbo.' },
        { user: consumer2.id, rating: 4, comment: 'Muy buen café, me encantaron las notas afrutadas. Lo preparo en V60 y queda perfecto.' },
        { user: consumer3.id, rating: 5, comment: 'El mejor café que he probado. La trazabilidad me encanta, puedo ver exactamente de dónde viene.' },
        { user: consumer1.id, rating: 4, comment: 'Excelente relación calidad-precio. Las notas de caramelo son adictivas.' },
        { user: consumer2.id, rating: 5, comment: 'Este café natural etíope es una experiencia. Blueberry en cada taza. Increíble.' },
        { user: consumer3.id, rating: 4, comment: 'Muy aromático y equilibrado. Perfecto para mi ritual matutino.' },
        { user: consumer1.id, rating: 5, comment: 'La fermentación anaeróbica le da un perfil único. Nunca había probado algo así.' },
        { user: consumer2.id, rating: 3, comment: 'Buen café pero el tueste oscuro no es lo mío. La calidad del grano es innegable.' },
        { user: consumer3.id, rating: 5, comment: 'El Geisha de La Esperanza es excepcional. Vale cada centavo.' },
        { user: consumer1.id, rating: 4, comment: 'Suave, dulce, con cuerpo. Me encanta saber que pago precio justo al agricultor.' },
        { user: consumer2.id, rating: 5, comment: 'Antigua volcánico es mi nuevo favorito. Ese carácter único del suelo volcánico se siente.' },
        { user: consumer3.id, rating: 4, comment: 'Perfecto para espresso. Crema dorada y sabor intenso sin ser amargo.' },
        { user: consumer1.id, rating: 5, comment: 'El honey process está increíble. Dulzura natural que no necesita azúcar.' },
        { user: consumer2.id, rating: 4, comment: 'Gran descubrimiento. Las notas florales del Yirgacheffe son inconfundibles.' },
        { user: consumer3.id, rating: 5, comment: 'Excelente para cold brew. Sabor suave y chocolatoso que dura horas.' },
    ];
    for (let i = 0; i < reviewData.length; i++) {
        const productIndex = i % products.length;
        await prisma.review.create({
            data: {
                userId: reviewData[i].user,
                productId: products[productIndex].id,
                rating: reviewData[i].rating,
                comment: reviewData[i].comment,
            },
        });
    }
    await prisma.address.create({
        data: {
            userId: consumer1.id,
            street: '123 Coffee Street, Apt 4B',
            city: 'Brooklyn',
            state: 'New York',
            country: 'United States',
            postalCode: '11201',
            isDefault: true,
        },
    });
    console.log('');
    console.log('✅ Seed completado:');
    console.log(`   👤 ${7} usuarios (1 admin + 3 consumers + 3 producers)`);
    console.log(`   🌱 ${3} productores`);
    console.log(`   ☕ ${products.length} productos`);
    console.log(`   🏷️ ${categories.length} categorías`);
    console.log(`   ⛓️ ${10 * 6} registros de trazabilidad`);
    console.log(`   ⭐ ${reviewData.length} reviews`);
    console.log('');
    console.log('   📧 Login admin:    admin@kafe.com / Admin123!');
    console.log('   📧 Login consumer: maria@test.com / User123!');
    console.log('');
}
main()
    .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map