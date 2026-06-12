export function getHourlyForecast(list) {
  return list.slice(0, 8);
}

export function getDailyForecast(list) {
  const days = {};

  list.forEach((item) => {
    const date = item.dt_txt.split(" ")[0];

    if (!days[date]) {
      days[date] = item;
    }
  });

  return Object.values(days).slice(0, 5);
}

export function getAqiLabel(level) {
  const labels = [
    "Good",
    "Fair",
    "Moderate",
    "Poor",
    "Very Poor",
  ];

  return labels[level - 1] || "Unknown";
}