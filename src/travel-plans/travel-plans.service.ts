/* eslint-disable prettier/prettier */
import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import {
    TravelPlan,
    TravelPlanDocument,
} from './schemas/travel-plan.schema';
import { CreateTravelPlanDto } from './dto/create-travel-plan.dto';
import { CountriesService } from '../countries/countries.service';

@Injectable()
export class TravelPlansService {
    constructor(
        @InjectModel(TravelPlan.name)
        private readonly travelPlanModel: Model<TravelPlanDocument>,

        private readonly countriesService: CountriesService,
    ) { }

    async create(createTravelPlanDto: CreateTravelPlanDto): Promise<TravelPlan> {
        const startDate = new Date(createTravelPlanDto.startDate);
        const endDate = new Date(createTravelPlanDto.endDate);

        if (endDate < startDate) {
            throw new BadRequestException(
                'La fecha de fin no puede ser anterior a la fecha de inicio',
            );
        }

        await this.countriesService.findByAlpha3Code(
            createTravelPlanDto.destinationCountryCode,
        );

        const travelPlan = await this.travelPlanModel.create({
            title: createTravelPlanDto.title,
            startDate,
            endDate,
            destinationCountryCode: createTravelPlanDto.destinationCountryCode,
        });

        return travelPlan;
    }

    async findAll(): Promise<TravelPlan[]> {
        return this.travelPlanModel.find().exec();
    }

    async findOne(id: string): Promise<TravelPlan> {
        const travelPlan = await this.travelPlanModel.findById(id).exec();

        if (!travelPlan) {
            throw new NotFoundException(`No se encontró el plan con id ${id}`);
        }

        return travelPlan;
    }

    async remove(id: string): Promise<void> {
        const result = await this.travelPlanModel.findByIdAndDelete(id).exec();

        if (!result) {
            throw new NotFoundException(`No se encontró el plan con id ${id}`);
        }
    }
}
