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
exports.TravelPlansService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const travel_plan_schema_1 = require("./schemas/travel-plan.schema");
const countries_service_1 = require("../countries/countries.service");
let TravelPlansService = class TravelPlansService {
    travelPlanModel;
    countriesService;
    constructor(travelPlanModel, countriesService) {
        this.travelPlanModel = travelPlanModel;
        this.countriesService = countriesService;
    }
    async create(createTravelPlanDto) {
        const startDate = new Date(createTravelPlanDto.startDate);
        const endDate = new Date(createTravelPlanDto.endDate);
        if (endDate < startDate) {
            throw new common_1.BadRequestException('La fecha de fin no puede ser anterior a la fecha de inicio');
        }
        await this.countriesService.findByAlpha3Code(createTravelPlanDto.destinationCountryCode);
        const travelPlan = await this.travelPlanModel.create({
            title: createTravelPlanDto.title,
            startDate,
            endDate,
            destinationCountryCode: createTravelPlanDto.destinationCountryCode,
        });
        return travelPlan;
    }
    async findAll() {
        return this.travelPlanModel.find().exec();
    }
    async findOne(id) {
        const travelPlan = await this.travelPlanModel.findById(id).exec();
        if (!travelPlan) {
            throw new common_1.NotFoundException(`No se encontró el plan con id ${id}`);
        }
        return travelPlan;
    }
    async remove(id) {
        const result = await this.travelPlanModel.findByIdAndDelete(id).exec();
        if (!result) {
            throw new common_1.NotFoundException(`No se encontró el plan con id ${id}`);
        }
    }
};
exports.TravelPlansService = TravelPlansService;
exports.TravelPlansService = TravelPlansService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(travel_plan_schema_1.TravelPlan.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        countries_service_1.CountriesService])
], TravelPlansService);
//# sourceMappingURL=travel-plans.service.js.map