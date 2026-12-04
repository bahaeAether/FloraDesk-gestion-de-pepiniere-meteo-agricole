const WEATHER_CODES = {
  0: { label: "Ciel dégagé", icon: "☀️" },
  1: { label: "Plutôt dégagé", icon: "🌤️" },
  2: { label: "Partiellement nuageux", icon: "⛅" },
  3: { label: "Couvert", icon: "☁️" },
  45: { label: "Brouillard", icon: "🌫️" },
  48: { label: "Brouillard givrant", icon: "🌫️" },
  51: { label: "Bruine légère", icon: "🌦️" },
  53: { label: "Bruine", icon: "🌦️" },
  55: { label: "Bruine forte", icon: "🌦️" },
  56: { label: "Bruine verglaçante", icon: "🌧️" },
  57: { label: "Bruine verglaçante", icon: "🌧️" },
  61: { label: "Pluie légère", icon: "🌧️" },
  63: { label: "Pluie", icon: "🌧️" },
  65: { label: "Pluie forte", icon: "🌧️" },
  66: { label: "Pluie verglaçante", icon: "🌧️" },
  67: { label: "Pluie verglaçante", icon: "🌧️" },
  71: { label: "Neige légère", icon: "🌨️" },
  73: { label: "Neige", icon: "🌨️" },
  75: { label: "Neige forte", icon: "❄️" },
  77: { label: "Grains de neige", icon: "🌨️" },
  80: { label: "Averses légères", icon: "🌦️" },
  81: { label: "Averses", icon: "🌧️" },
  82: { label: "Averses violentes", icon: "⛈️" },
  85: { label: "Averses de neige", icon: "🌨️" },
  86: { label: "Fortes averses de neige", icon: "❄️" },
  95: { label: "Orage", icon: "⛈️" },
  96: { label: "Orage avec grêle", icon: "⛈️" },
  99: { label: "Orage avec forte grêle", icon: "⛈️" },
};

async function getCityCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Erreur lors de la recherche de la ville.");
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("Ville introuvable.");
  }

  const cityData = data.results[0];

  return {
    name: cityData.name,
    latitude: cityData.latitude,
    longitude: cityData.longitude,
    country: cityData.country,
  };
}

async function getWeatherData(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m,weather_code`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Erreur lors de la récupération des données météo.");
  }

  const data = await response.json();

  return data.current;
}

function getWateringAdvice(weatherCode) {
  switch (weatherCode) {
    case 0:
      return "Ciel dégagé : vérifiez l'humidité du sol. Un arrosage peut être nécessaire.";

    case 1:
    case 2:
    case 3:
      return "Temps nuageux : vérifiez l'humidité du sol avant d'arroser.";

    case 45:
    case 48:
      return "Brouillard : vérifiez l'humidité du sol avant d'arroser.";

    case 51:
    case 53:
    case 55:
    case 56:
    case 57:
      return "Bruine : réduisez l'arrosage, car les plantes reçoivent déjà un peu d'humidité.";

    case 61:
    case 63:
    case 65:
    case 66:
    case 67:
      return "Pluie : évitez d'arroser si le sol est déjà humide.";

    case 71:
    case 73:
    case 75:
    case 77:
      return "Neige : évitez l'arrosage et surveillez les conditions des plantes.";

    case 80:
    case 81:
    case 82:
      return "Averses : évitez d'arroser si le sol est humide.";

    case 85:
    case 86:
      return "Averses de neige : surveillez les plantes et évitez l'arrosage.";

    case 95:
    case 96:
    case 99:
      return "Orage : évitez l'arrosage et vérifiez l'état du sol.";

    default:
      return "Conditions météo inconnues : vérifiez l'humidité du sol avant d'arroser.";
  }
}

export async function displayWeather(cityInput, weatherResults) {
  const city = cityInput.value.trim();

  if (city === "") {
    weatherResults.textContent = "Veuillez saisir une ville.";
    return;
  }

  weatherResults.textContent = "Chargement des données météo...";

  try {
    const cityData = await getCityCoordinates(city);

    const weather = await getWeatherData(cityData.latitude, cityData.longitude);

    const weatherInfo = WEATHER_CODES[weather.weather_code] || {
      label: "Conditions inconnues",
      icon: "🌡️",
    };

    const wateringAdvice = getWateringAdvice(weather.weather_code);

    weatherResults.innerHTML = `
      <h3>
        ${weatherInfo.icon} ${cityData.name}${cityData.country ? ", " + cityData.country : ""}
      </h3>
      <p class="weather-condition">${weatherInfo.label}</p>

      <div class="weather-details">
        <article class="weather-card">
          <h4>Température</h4>
          <p>${weather.temperature_2m} °C</p>
        </article>

        <article class="weather-card">
          <h4>Précipitations</h4>
          <p>${weather.precipitation} mm</p>
        </article>

        <article class="weather-card">
          <h4>Vent</h4>
          <p>${weather.wind_speed_10m} km/h</p>
        </article>
      </div>

      <div class="watering-advice">
        <h4>Conseil d'arrosage</h4>
        <p>${wateringAdvice}</p>
      </div>
    `;
  } catch (error) {
    let errorMessage = "";

    if (error.message === "Ville introuvable.") {
      errorMessage = "Ville introuvable. Vérifiez le nom et réessayez.";
    } else if (error instanceof TypeError) {
      errorMessage =
        "Problème de connexion. Vérifiez votre connexion internet.";
    } else {
      errorMessage =
        "Impossible de récupérer les données météo. Réessayez plus tard.";
    }

    weatherResults.textContent = "";

    const errorText = document.createElement("p");
    errorText.textContent = errorMessage;

    const retryButton = document.createElement("button");
    retryButton.textContent = "Réessayer";
    retryButton.type = "button";
    retryButton.classList.add("retry-button");

    retryButton.addEventListener("click", function () {
      displayWeather(cityInput, weatherResults);
    });

    weatherResults.append(errorText, retryButton);
  }
}
