/* eslint-disable prettier/prettier */
import { Transform } from 'class-transformer';
import {
    IsDateString,
    IsNotEmpty,
    IsString,
    Length,
} from 'class-validator';

export class CreateTravelPlanDto {
    @IsString()
    @IsNotEmpty()
    @Transform(({ value }: { value: string }) => value.trim())
    title!: string;

    @IsDateString()
    startDate!: string;

    @IsDateString()
    endDate!: string;

    @IsString()
    @IsNotEmpty()
    @Length(3, 3)
    @Transform(({ value }: { value: string }) =>
        value.trim().toUpperCase(),
    )
    destinationCountryCode!: string;
}
