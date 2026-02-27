import { WeatherAPI } from './api/WeatherAPI';
import * as dotenv from 'dotenv';
import * as path from 'path';
dotenv.config({ path: path.resolve(__dirname, '../.env') });


const baseUrl: string = process.env.BASE_URL;
const apiKey: string = process.env.API_KEY;
const timeout: number = 5; 

let api: WeatherAPI = new WeatherAPI(baseUrl, apiKey, timeout);

let response: any =  api.GetForecast("Paris", 1);


