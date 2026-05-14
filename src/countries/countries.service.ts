import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Country, CountryDocument } from './schemas/country.schema';
import { RestCountriesProvider } from './rest-countries.provider';

@Injectable()
export class CountriesService {
  constructor(
    @InjectModel(Country.name)
    private readonly countryModel: Model<CountryDocument>,

    private readonly restCountriesProvider: RestCountriesProvider,
  ) {}

  async findByAlpha3Code(code: string): Promise<Country> {
    const normalizedCode = code.toUpperCase();

    const localCountry = await this.countryModel.findOne({
      alpha3Code: normalizedCode,
    });

    if (localCountry) {
      return localCountry;
    }

    const externalCountry =
      await this.restCountriesProvider.findByAlpha3Code(normalizedCode);

    const newCountry = await this.countryModel.create(externalCountry);

    return newCountry;
  }
}
