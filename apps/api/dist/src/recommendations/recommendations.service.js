"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecommendationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let RecommendationsService = class RecommendationsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    cosineSimilarity(vecA, vecB) {
        const dot = vecA.reduce((sum, val, i) => sum + val * vecB[i], 0);
        const magA = Math.sqrt(vecA.reduce((sum, val) => sum + val * val, 0));
        const magB = Math.sqrt(vecB.reduce((sum, val) => sum + val * val, 0));
        if (magA === 0 || magB === 0)
            return 0;
        return dot / (magA * magB);
    }
    async saveProfile(userId, dto) {
        const profile = {
            sweetness: dto.sweetness / 10,
            acidity: dto.acidity / 10,
            body: dto.body / 10,
            bitterness: dto.bitterness / 10,
            preferredOrigins: dto.preferredOrigins,
            preferredProcesses: dto.preferredProcesses,
            flavorNotes: dto.flavorNotes,
        };
        await this.prisma.user.update({
            where: { id: userId },
            data: {
                flavorProfile: profile,
            },
        });
        return profile;
    }
    async getRecommendations(userId) {
        const user = await this.prisma.user.findUnique({ where: { id: userId } });
        if (!user || !user.flavorProfile) {
            return this.getFeaturedRecommendations();
        }
        const userProfile = user.flavorProfile;
        const products = await this.prisma.product.findMany({
            where: {
                isActive: true,
            },
        });
        return this.rankProductsByProfile(products, userProfile);
    }
    async getRecommendationsByProfile(dto) {
        const userProfile = {
            sweetness: dto.sweetness / 10,
            acidity: dto.acidity / 10,
            body: dto.body / 10,
            bitterness: dto.bitterness / 10,
            preferredOrigins: dto.preferredOrigins,
            preferredProcesses: dto.preferredProcesses,
            flavorNotes: dto.flavorNotes,
        };
        const products = await this.prisma.product.findMany({
            where: { isActive: true },
        });
        return this.rankProductsByProfile(products, userProfile);
    }
    async getFeaturedRecommendations() {
        return this.prisma.product.findMany({
            where: { isActive: true },
            orderBy: { scoreSca: 'desc' },
            take: 5,
            include: { producer: true },
        });
    }
    rankProductsByProfile(products, userProfile) {
        const scored = products
            .map((product) => {
            const pProfile = {
                sweetness: typeof product.sweetness === 'number'
                    ? product.sweetness
                    : (product.sweetness?.toNumber() ?? 0),
                acidity: typeof product.acidity === 'number'
                    ? product.acidity
                    : (product.acidity?.toNumber() ?? 0),
                body: typeof product.body === 'number'
                    ? product.body
                    : (product.body?.toNumber() ?? 0),
                bitterness: typeof product.bitterness === 'number'
                    ? product.bitterness
                    : (product.bitterness?.toNumber() ?? 0),
            };
            const baseScore = this.cosineSimilarity([
                userProfile.sweetness,
                userProfile.acidity,
                userProfile.body,
                userProfile.bitterness,
            ], [
                pProfile.sweetness,
                pProfile.acidity,
                pProfile.body,
                pProfile.bitterness,
            ]);
            let bonus = 0;
            if (userProfile.preferredOrigins.includes(product.originCountry))
                bonus += 0.08;
            if (userProfile.preferredProcesses.includes(product.process))
                bonus += 0.08;
            if (product.flavorNotes) {
                const matchCount = product.flavorNotes.filter((note) => userProfile.flavorNotes.some((userNote) => userNote.toLowerCase() === note.toLowerCase())).length;
                bonus += Math.min(matchCount * 0.03, 0.12);
            }
            const score = baseScore + bonus;
            return { product, score };
        })
            .sort((a, b) => b.score - a.score)
            .slice(0, 5)
            .map((p) => p.product);
        return scored;
    }
};
exports.RecommendationsService = RecommendationsService;
exports.RecommendationsService = RecommendationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RecommendationsService);
//# sourceMappingURL=recommendations.service.js.map