import { Model } from 'mongoose';
import { CountriesService } from '../countries/countries.service';
import { UsersService } from '../users/users.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { CreateTravelPlanDto } from './dto/create-travel-plan.dto';
import { TravelPlan, TravelPlanDocument } from './schemas/travel-plan.schema';
export declare class TravelPlansService {
    private readonly travelPlanModel;
    private readonly countriesService;
    private readonly usersService;
    constructor(travelPlanModel: Model<TravelPlanDocument>, countriesService: CountriesService, usersService: UsersService);
    create(createTravelPlanDto: CreateTravelPlanDto): Promise<TravelPlan>;
    findAll(): Promise<TravelPlan[]>;
    findOne(id: string): Promise<TravelPlan>;
    addExpense(id: string, createExpenseDto: CreateExpenseDto): Promise<TravelPlan>;
    findExpenses(id: string): Promise<import("./schemas/travel-plan.schema").Expense[]>;
    remove(id: string): Promise<void>;
}
