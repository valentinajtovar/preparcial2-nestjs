import { Model } from 'mongoose';
import { Country, CountryDocument } from './schemas/country.schema';
import { RestCountriesProvider } from './rest-countries.provider';
export declare class CountriesService {
    private readonly countryModel;
    private readonly restCountriesProvider;
    constructor(countryModel: Model<CountryDocument>, restCountriesProvider: RestCountriesProvider);
    findByAlpha3Code(code: string): Promise<Country>;
}
