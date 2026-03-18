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
exports.QuizRecommendationDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class QuizRecommendationDto {
    sweetness;
    acidity;
    body;
    bitterness;
    preferredOrigins;
    preferredProcesses;
    flavorNotes;
}
exports.QuizRecommendationDto = QuizRecommendationDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 7, description: 'Dulzura 1-10' }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10),
    __metadata("design:type", Number)
], QuizRecommendationDto.prototype, "sweetness", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 5, description: 'Acidez 1-10' }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10),
    __metadata("design:type", Number)
], QuizRecommendationDto.prototype, "acidity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 6, description: 'Cuerpo 1-10' }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10),
    __metadata("design:type", Number)
], QuizRecommendationDto.prototype, "body", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 3, description: 'Amargor 1-10' }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10),
    __metadata("design:type", Number)
], QuizRecommendationDto.prototype, "bitterness", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: ['Colombia', 'Ethiopia'] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayNotEmpty)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], QuizRecommendationDto.prototype, "preferredOrigins", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: ['WASHED', 'NATURAL'] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayNotEmpty)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], QuizRecommendationDto.prototype, "preferredProcesses", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: ['Chocolate', 'Cítricos'] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayNotEmpty)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], QuizRecommendationDto.prototype, "flavorNotes", void 0);
//# sourceMappingURL=quiz-recommendation.dto.js.map