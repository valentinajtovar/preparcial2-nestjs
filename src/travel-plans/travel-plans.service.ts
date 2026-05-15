import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { CountriesService } from '../countries/countries.service';
import { UsersService } from '../users/users.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { CreateTravelPlanDto } from './dto/create-travel-plan.dto';
// eslint-disable-next-line prettier/prettier
import {
  TravelPlan,
  TravelPlanDocument,
} from './schemas/travel-plan.schema';

@Injectable()
export class TravelPlansService {
  constructor(
    @InjectModel(TravelPlan.name)
    private readonly travelPlanModel: Model<TravelPlanDocument>,

    private readonly countriesService: CountriesService,
    private readonly usersService: UsersService,
  ) {}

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

    await this.usersService.findById(createTravelPlanDto.userId);

    const travelPlan = await this.travelPlanModel.create({
      title: createTravelPlanDto.title,
      startDate,
      endDate,
      destinationCountryCode: createTravelPlanDto.destinationCountryCode,
      userId: createTravelPlanDto.userId,
      expenses: [],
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

  async addExpense(
    id: string,
    createExpenseDto: CreateExpenseDto,
  ): Promise<TravelPlan> {
    const travelPlan = await this.travelPlanModel.findById(id).exec();

    if (!travelPlan) {
      throw new NotFoundException(`No se encontró el plan con id ${id}`);
    }

    if (!travelPlan.expenses) {
      travelPlan.expenses = [];
    }

    travelPlan.expenses.push({
      description: createExpenseDto.description,
      amount: createExpenseDto.amount,
      category: createExpenseDto.category,
    });

    await travelPlan.save();

    return travelPlan;
  }

  async findExpenses(id: string) {
    const travelPlan = await this.findOne(id);
    return travelPlan.expenses;
  }

  async remove(id: string): Promise<void> {
    const result = await this.travelPlanModel.findByIdAndDelete(id).exec();

    if (!result) {
      throw new NotFoundException(`No se encontró el plan con id ${id}`);
    }
  }
}
