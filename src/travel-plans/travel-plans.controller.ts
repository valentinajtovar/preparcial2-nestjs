import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';

import { CreateExpenseDto } from './dto/create-expense.dto';
import { CreateTravelPlanDto } from './dto/create-travel-plan.dto';
import { TravelPlansService } from './travel-plans.service';

@Controller('travel-plans')
export class TravelPlansController {
  constructor(private readonly travelPlansService: TravelPlansService) {}

  @Post()
  create(@Body() createTravelPlanDto: CreateTravelPlanDto) {
    return this.travelPlansService.create(createTravelPlanDto);
  }

  @Get()
  findAll() {
    return this.travelPlansService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.travelPlansService.findOne(id);
  }

  @Post(':id/expenses')
  addExpense(
    @Param('id') id: string,
    @Body() createExpenseDto: CreateExpenseDto,
  ) {
    return this.travelPlansService.addExpense(id, createExpenseDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.travelPlansService.remove(id);
  }

  @Get(':id/expenses')
  findExpenses(@Param('id') id: string) {
    return this.travelPlansService.findExpenses(id);
  }
}
