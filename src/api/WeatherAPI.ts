// 07:55 216

import axios from 'axios';

interface API 
{
//	_baseUrl: string;
	GetForecast(area: string, days: number);	
}


export class WeatherAPI implements API
{
	private _apiKey: string;
	private _baseUrl: string;

	constructor(baseUrl: string, apiKey: string, timeout: number)
	{
		this._apiKey = apiKey;
		this._baseUrl = baseUrl;
		//axios.defaults.baseURL = baseURL;
		//axios.defaults.headers.common['Authorization'] = 'Bearer ${authToken}';
		//axios.defaults.timeout = timeout;
	}

	public async GetForecast(area: string, days: number)
	{
		const forecast = await axios.get(this._baseUrl+"/forecast.json",
		  {params: { 
		  key: this._apiKey,
		  q: area,
		  days: days,
		  api: "no" // disable air quality data
		   }}
		)
		.catch(function (error) {
		    if (error.response) {
		      // The request was made and the server responded with a status code
		      // that falls out of the range of 2xx
		      console.log(error.response.data);
		      console.log(error.response.status);
		      console.log(error.response.headers);
		    } else if (error.request) {
		      // The request was made but no response was received
		      console.log(error.request);
		    } else {
		      // Something happened in setting up the request that triggered an Error
		      console.log('Error', error.message);
		    }
		    console.log(error.config);
		});

		return forecast;
	}
}
