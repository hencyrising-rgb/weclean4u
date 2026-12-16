
declare module 'country-telephone-data' {
  export interface CountryData {
    name: string;
    iso2: string;
    dialCode: string;
  }
  export const allCountries: CountryData[];
}
