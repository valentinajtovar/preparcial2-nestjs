import { Injectable, NotFoundException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

type RestCountryResponse = {
  cca3: string;
  name: {
    common: string;
    official: string;
  };
  region: string;
  capital?: string[];
  population: number;
  flags?: {
    png?: string;
  };
};

@Injectable()
export class RestCountriesProvider {
  constructor(private readonly httpService: HttpService) {}

  async findByAlpha3Code(code: string) {
    const url = `https://restcountries.com/v3.1/alpha/${code}`;

    try {
      const response = await firstValueFrom(
        this.httpService.get<RestCountryResponse[]>(url),
      );

      const country = response.data[0];

      return {
        alpha3Code: country.cca3,
        name: country.name.common,
        region: country.region,
        capital: country.capital?.[0] ?? 'No disponible',
        population: country.population,
        flagUrl: country.flags?.png ?? '',
      };
    } catch {
      throw new NotFoundException(`No se encontró el país con código ${code}`);
    }
  }
}
