const GEO_URL = import.meta.env.VITE_GEO_URL;
const WEATHER_URL = import.meta.env.VITE_WEATHER_URL;

export async function getWeather(cityName) {
  // أول طلب: البحث عن المدينة
  const geoResponse = await fetch(
    `${GEO_URL}/search?name=${encodeURIComponent(
      cityName
    )}&count=1&language=en&format=json`
  );

  if (!geoResponse.ok) {
    throw new Error("Failed to search for the city");
  }

  const geoData = await geoResponse.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("City not found");
  }

  const city = geoData.results[0];

  // ثاني طلب: جلب الطقس باستخدام الإحداثيات
  const weatherResponse = await fetch(
    `${WEATHER_URL}/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
  );

  if (!weatherResponse.ok) {
    throw new Error("Failed to fetch weather");
  }

  const weatherData = await weatherResponse.json();

  return {
    name: city.name,
    country: city.country,
    latitude: city.latitude,
    longitude: city.longitude,

    temperature: weatherData.current.temperature_2m,
    humidity: weatherData.current.relative_humidity_2m,
    windSpeed: weatherData.current.wind_speed_10m,
    weatherCode: weatherData.current.weather_code,
  };
}