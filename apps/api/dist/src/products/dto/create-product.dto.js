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
exports.CreateProductDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const client_1 = require("@prisma/client");
class CreateProductDto {
    name;
    description;
    originCountry;
    originRegion;
    producerId;
    variety;
    stripePriceId;
    process;
    roastLevel;
    flavorNotes;
    scoreSca;
    priceCents;
    weightGrams;
    stockQuantity;
    imageUrl;
    isActive;
    harvestDate;
    latitude;
    longitude;
    sweetness;
    acidity;
    body;
    bitterness;
    aftertaste;
}
exports.CreateProductDto = CreateProductDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Colombian Dark Roast' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateProductDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Café de altura con notas de chocolate y caramelo' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateProductDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Colombia' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateProductDto.prototype, "originCountry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Antioquia' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateProductDto.prototype, "originRegion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'producer-id-uuid' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateProductDto.prototype, "producerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Caturra' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateProductDto.prototype, "variety", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'price_1AbCdEfGh' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateProductDto.prototype, "stripePriceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: client_1.ProcessMethod.WASHED,
        enum: Object.values(client_1.ProcessMethod),
    }),
    (0, class_validator_1.IsEnum)(client_1.ProcessMethod),
    __metadata("design:type", String)
], CreateProductDto.prototype, "process", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: client_1.RoastLevel.MEDIUM, enum: Object.values(client_1.RoastLevel) }),
    (0, class_validator_1.IsEnum)(client_1.RoastLevel),
    __metadata("design:type", String)
], CreateProductDto.prototype, "roastLevel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: ['chocolate', 'caramelo'] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayNotEmpty)(),
    (0, class_validator_1.ArrayUnique)(),
    __metadata("design:type", Array)
], CreateProductDto.prototype, "flavorNotes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 86.5 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "scoreSca", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1999, description: 'Precio en centavos' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "priceCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 340, description: 'Peso en gramos' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "weightGrams", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 25 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "stockQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'https://cdn.example.com/coffee.png',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUrl)(),
    __metadata("design:type", String)
], CreateProductDto.prototype, "imageUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true, required: false }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateProductDto.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-04-01T00:00:00.000Z', required: false }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Date)
], CreateProductDto.prototype, "harvestDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2.12345678, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "latitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: -75.12345678, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "longitude", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0.72, required: false, description: '0-1 decimal' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "sweetness", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0.44, required: false, description: '0-1 decimal' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "acidity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0.62, required: false, description: '0-1 decimal' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "body", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0.28, required: false, description: '0-1 decimal' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "bitterness", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0.2, required: false, description: '0-1 decimal' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1),
    __metadata("design:type", Number)
], CreateProductDto.prototype, "aftertaste", void 0);
//# sourceMappingURL=create-product.dto.js.map