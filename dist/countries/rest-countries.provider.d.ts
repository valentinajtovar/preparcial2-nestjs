import { HttpService } from '@nestjs/axios';
export declare class RestCountriesProvider {
    private readonly httpService;
    constructor(httpService: HttpService);
    findByAlpha3Code(code: string): Promise<{
        alpha3Code: string;
        name: string;
        region: string;
        capital: string;
        population: number;
        flagUrl: string;
    }>;
}
