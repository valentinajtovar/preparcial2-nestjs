import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type TravelPlanDocument = HydratedDocument<TravelPlan>;

@Schema({ _id: true })
export class Expense {
  @Prop({ required: true })
  description!: string;

  @Prop({ required: true })
  amount!: number;

  @Prop({ required: true })
  category!: string;
}

export const ExpenseSchema = SchemaFactory.createForClass(Expense);

@Schema({ timestamps: true })
export class TravelPlan {
  @Prop({ required: true })
  title!: string;

  @Prop({ required: true })
  startDate!: Date;

  @Prop({ required: true })
  endDate!: Date;

  @Prop({ required: true })
  destinationCountryCode!: string;

  @Prop({
    type: [ExpenseSchema],
    default: [],
  })
  expenses!: Expense[];

  @Prop({ required: true })
  userId!: string;
}

export const TravelPlanSchema = SchemaFactory.createForClass(TravelPlan);
