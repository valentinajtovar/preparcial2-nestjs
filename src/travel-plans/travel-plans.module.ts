/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { TravelPlansController } from './travel-plans.controller';
import { TravelPlansService } from './travel-plans.service';
// eslint-disable-next-line prettier/prettier
import {
    TravelPlan,
    TravelPlanSchema,
} from './schemas/travel-plan.schema';
import { CountriesModule } from '../countries/countries.module';
import { UsersModule } from '../users/users.module';

@Module({
    imports: [
        CountriesModule,
        UsersModule,
        MongooseModule.forFeature([
            {
                name: TravelPlan.name,
                schema: TravelPlanSchema,
            },
        ]),
    ],
    controllers: [TravelPlansController],
    providers: [TravelPlansService],
})
export class TravelPlansModule { }
