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
exports.CreateTraceEventDto = exports.TraceStage = void 0;
const class_validator_1 = require("class-validator");
var TraceStage;
(function (TraceStage) {
    TraceStage["HARVESTED"] = "HARVESTED";
    TraceStage["PROCESSED"] = "PROCESSED";
    TraceStage["ROASTED"] = "ROASTED";
    TraceStage["PACKAGED"] = "PACKAGED";
    TraceStage["SHIPPED"] = "SHIPPED";
})(TraceStage || (exports.TraceStage = TraceStage = {}));
class CreateTraceEventDto {
    productId;
    stage;
    description;
    location;
    latitude;
    longitude;
}
exports.CreateTraceEventDto = CreateTraceEventDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateTraceEventDto.prototype, "productId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(TraceStage),
    __metadata("design:type", String)
], CreateTraceEventDto.prototype, "stage", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateTraceEventDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateTraceEventDto.prototype, "location", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateTraceEventDto.prototype, "latitude", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateTraceEventDto.prototype, "longitude", void 0);
//# sourceMappingURL=create-event.dto.js.map