import { CreateExpenseDto } from './dto/create-expense.dto';
import { CreateTravelPlanDto } from './dto/create-travel-plan.dto';
import { TravelPlansService } from './travel-plans.service';
export declare class TravelPlansController {
    private readonly travelPlansService;
    constructor(travelPlansService: TravelPlansService);
    create(createTravelPlanDto: CreateTravelPlanDto): Promise<import("./schemas/travel-plan.schema").TravelPlan>;
    findAll(): Promise<import("./schemas/travel-plan.schema").TravelPlan[]>;
    findOne(id: string): Promise<import("./schemas/travel-plan.schema").TravelPlan>;
    addExpense(id: string, createExpenseDto: CreateExpenseDto): Promise<import("./schemas/travel-plan.schema").TravelPlan>;
    remove(id: string): Promise<void>;
    findExpenses(id: string): Promise<import("./schemas/travel-plan.schema").Expense[]>;
}
