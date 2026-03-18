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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecommendationsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const recommendations_service_1 = require("./recommendations.service");
const quiz_recommendation_dto_1 = require("./dto/quiz-recommendation.dto");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
let RecommendationsController = class RecommendationsController {
    service;
    constructor(service) {
        this.service = service;
    }
    async quiz(user, dto) {
        if (user?.id) {
            await this.service.saveProfile(user.id, dto);
            return this.service.getRecommendations(user.id);
        }
        return this.service.getRecommendationsByProfile(dto);
    }
    async getRecommendations(user) {
        if (!user?.id) {
            return this.service.getFeaturedRecommendations();
        }
        return this.service.getRecommendations(user.id);
    }
};
exports.RecommendationsController = RecommendationsController;
__decorate([
    (0, common_1.Post)('quiz'),
    (0, swagger_1.ApiOperation)({
        summary: 'Enviar respuestas del quiz y retornar cafés recomendados',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Recomendaciones generadas' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, quiz_recommendation_dto_1.QuizRecommendationDto]),
    __metadata("design:returntype", Promise)
], RecommendationsController.prototype, "quiz", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Obtener recomendaciones basadas en perfil guardado',
    }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Recomendaciones retornadas' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], RecommendationsController.prototype, "getRecommendations", null);
exports.RecommendationsController = RecommendationsController = __decorate([
    (0, swagger_1.ApiTags)('Recommendations'),
    (0, common_1.Controller)('recommendations'),
    __metadata("design:paramtypes", [recommendations_service_1.RecommendationsService])
], RecommendationsController);
//# sourceMappingURL=recommendations.controller.js.map