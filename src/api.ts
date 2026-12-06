import { weatherSchema } from "./schemas/weatherSchema";

const API_KEY = import.meta.env.VITE_API_KEY;

export async function getWeather({ lat, lon }: { lat: number; lon: number }) {

    // console.log('API_KEY:', API_KEY); // Log the API key to verify it's being read correctly
    
    const response = await fetch(`https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&units=metric&exclude=minutely,alerts&lang=en&appid=${API_KEY}`);
    
    // const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&exclude=minutely,alerts&lang=en&appid=${API_KEY}`);

    if (!response.ok) {
        const body = await response.text();
        console.error(`Weather API request failed (${response.status}):`, body);
        throw new Error(`Weather API request failed with status ${response.status}`);
    }

    const data = await response.json();
    const result = weatherSchema.safeParse(data);

    if (!result.success) {
        console.error('Weather response did not match schema:', result.error.issues);
        throw new Error('Weather response did not match schema');
    }

    return result.data;
}