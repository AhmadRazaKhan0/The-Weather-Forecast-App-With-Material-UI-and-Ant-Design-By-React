const KEY = "recent_cities";

export function saveCity(city) {
  const cleanCity = city.trim();
  if (!cleanCity) return;

  let cities = JSON.parse(localStorage.getItem(KEY)) || [];

  cities = cities.filter((item) => item.toLowerCase() !== cleanCity.toLowerCase());
  cities.unshift(cleanCity);

  localStorage.setItem(KEY, JSON.stringify(cities.slice(0, 5)));
}

export function getCities() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

export function clearCities() {
  localStorage.removeItem(KEY);
}