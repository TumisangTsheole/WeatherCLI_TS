"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var WeatherAPI_1 = require("./api/WeatherAPI");
var dotenv = require("dotenv");
var path = require("path");
dotenv.config({ path: path.resolve(__dirname, '../.env') });
var baseUrl = process.env.BASE_URL;
var apiKey = process.env.API_KEY;
var timeout = 5;
var api = new WeatherAPI_1.WeatherAPI(baseUrl, apiKey, timeout);
// let response: any =
api.GetForecast("Paris", 1);
