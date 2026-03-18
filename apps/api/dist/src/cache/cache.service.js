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
var CacheService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CacheService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const redis_1 = require("@upstash/redis");
let CacheService = CacheService_1 = class CacheService {
    configService;
    redis;
    logger = new common_1.Logger(CacheService_1.name);
    isConnected = false;
    constructor(configService) {
        this.configService = configService;
    }
    onModuleInit() {
        const url = this.configService.get('UPSTASH_REDIS_REST_URL');
        const token = this.configService.get('UPSTASH_REDIS_REST_TOKEN');
        if (!url || !token || url.includes('TU-URL')) {
            this.logger.warn('⚠️ Redis not configured');
            return;
        }
        try {
            this.redis = new redis_1.Redis({ url, token });
            this.isConnected = true;
            this.logger.log('✅ Upstash Redis connected');
        }
        catch (error) {
            this.logger.error('❌ Redis failed:', error);
        }
    }
    async get(key) {
        if (!this.isConnected)
            return null;
        try {
            return await this.redis.get(key);
        }
        catch {
            return null;
        }
    }
    async set(key, value, ttl = 300) {
        if (!this.isConnected)
            return;
        try {
            await this.redis.set(key, value, { ex: ttl });
        }
        catch {
        }
    }
    async del(key) {
        if (!this.isConnected)
            return;
        try {
            await this.redis.del(key);
        }
        catch {
        }
    }
};
exports.CacheService = CacheService;
exports.CacheService = CacheService = CacheService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], CacheService);
//# sourceMappingURL=cache.service.js.map