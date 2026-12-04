let plants = [];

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

const pagination = document.getElementById("pagination");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-select");
const cityInput = document.getElementById("city-input");
const plantForm = document.getElementById("plant-form");
const addPlantDialog = document.getElementById("add-plant-dialog");
const openAddDialogButton = document.getElementById("open-add-dialog");
const closeAddDialogButton = document.getElementById("close-add-dialog");
const cancelAddButton = document.getElementById("cancel-add");

const itemsPerPage = 9;
let currentPage = 1;

function validateName(name) {
  const nameRegex = /^[A-Za-zÀ-ÿ\s'-]{2,50}$/;

  return nameRegex.test(name.trim());
}

function validateScientificName(name) {
  const scientificNameRegex = /^[A-Za-zÀ-ÿ\s'-]{2,80}$/;

  return scientificNameRegex.test(name.trim());
}

function validateCategory(category) {
  const categories = [
    "Intérieur",
    "Aromatique",
    "Arbre fruitier",
    "Succulente",
  ];

  return categories.includes(category);
}

function validateExposure(exposure) {
  const exposures = [
    "Plein soleil",
    "Lumière directe",
    "Lumière indirecte",
    "Mi-ombre",
    "Ombre",
  ];

  return exposures.includes(exposure);
}

function validateQuantity(quantity) {
  const quantityRegex = /^\d+$/;

  return quantityRegex.test(quantity) && Number(quantity) >= 0;
}

function validatePrice(price) {
  const priceRegex = /^\d+(\.\d{1,2})?$/;

  return priceRegex.test(price) && Number(price) > 0;
}

async function validateImageUrl(url) {
  if (url.trim() === "") {
    return true;
  }

  const image = new Image();

  return new Promise((resolve) => {
    image.onload = () => resolve(true);
    image.onerror = () => resolve(false);

    image.src = url;
  });
}

async function validateForm() {
  let isValid = true;

  const name = document.getElementById("plant-name").value.trim();
  const scientificName = document
    .getElementById("plant-scientific-name")
    .value.trim();
  const category = document.getElementById("plant-category").value;
  const exposure = document.getElementById("plant-exposure").value;
  const quantity = document.getElementById("plant-quantity").value;
  const price = document.getElementById("plant-price").value;
  const image = document.getElementById("plant-image").value.trim();

  const nameExists = plants.some((plant) => {
    return plant.nom === name;
  });

  if (!validateName(name)) {
    showError(
      "name-error",
      "Le nom doit contenir entre 2 et 50 caractères valides.",
    );
    isValid = false;
  } else if (nameExists) {
    showError("name-error", "Le nom doit être unique.");
    isValid = false;
  } else {
    showError("name-error", "");
  }

  const scientificNameExists = plants.some((plant) => {
    return plant.nomScientifique === scientificName;
  });

  if (!validateScientificName(scientificName)) {
    showError(
      "scientific-name-error",
      "Le nom scientifique doit contenir entre 2 et 80 caractères valides.",
    );
    isValid = false;
  } else if (scientificNameExists) {
    showError("scientific-name-error", "Le nom scientifique doit être unique.");
    isValid = false;
  } else {
    showError("scientific-name-error", "");
  }

  if (!validateCategory(category)) {
    showError("category-error", "Veuillez choisir une catégorie.");
    isValid = false;
  } else {
    showError("category-error", "");
  }

  if (!validateExposure(exposure)) {
    showError("exposure-error", "Veuillez choisir une exposition.");
    isValid = false;
  } else {
    showError("exposure-error", "");
  }

  if (!validateQuantity(quantity)) {
    showError(
      "quantity-error",
      "La quantité doit être un entier positif ou nul.",
    );
    isValid = false;
  } else {
    showError("quantity-error", "");
  }

  if (!validatePrice(price)) {
    showError("price-error", "Le prix doit être un nombre supérieur à zéro.");
    isValid = false;
  } else {
    showError("price-error", "");
  }

  const validImage = await validateImageUrl(image);

  if (!validImage) {
    showError("image-error", "Veuillez saisir une URL d'image valide.");
    isValid = false;
  } else {
    showError("image-error", "");
  }

  return isValid;
}

async function validateEditForm() {
  let isValid = true;

  const name = document.getElementById("edit-plant-name").value.trim();
  const scientificName = document
    .getElementById("edit-plant-scientific-name")
    .value.trim();
  const category = document.getElementById("edit-plant-category").value;
  const exposure = document.getElementById("edit-plant-exposure").value;
  const quantity = document.getElementById("edit-plant-quantity").value;
  const price = document.getElementById("edit-plant-price").value;
  const image = document.getElementById("edit-plant-image").value.trim();
  const plantId = document.getElementById("edit-plant-id").value;

  const nameExists = plants.some((plant) => {
    if (plantId === plant.id) return false;
    return plant.nom === name;
  });

  if (!validateName(name)) {
    showError(
      "name-error",
      "Le nom doit contenir entre 2 et 50 caractères valides.",
    );
    isValid = false;
  } else if (nameExists) {
    showError("edit-name-error", "Le nom doit être unique.");
    isValid = false;
  } else {
    showError("edit-name-error", "");
  }

  const scientificNameExists = plants.some((plant) => {
    if (plantId === plant.id) return false;
    return plant.nomScientifique === scientificName;
  });

  if (!validateScientificName(scientificName)) {
    showError(
      "scientific-name-error",
      "Le nom scientifique doit contenir entre 2 et 80 caractères valides.",
    );
    isValid = false;
  } else if (scientificNameExists) {
    showError(
      "edit-scientific-name-error",
      "Le nom scientifique doit être unique.",
    );
    isValid = false;
  } else {
    showError("edit-scientific-name-error", "");
  }

  if (!validateCategory(category)) {
    showError("edit-category-error", "Veuillez choisir une catégorie.");
    isValid = false;
  } else {
    showError("edit-category-error", "");
  }

  if (!validateExposure(exposure)) {
    showError("edit-exposure-error", "Veuillez choisir une exposition.");
    isValid = false;
  } else {
    showError("edit-exposure-error", "");
  }

  if (!validateQuantity(quantity)) {
    showError(
      "edit-quantity-error",
      "La quantité doit être un entier positif ou nul.",
    );
    isValid = false;
  } else {
    showError("edit-quantity-error", "");
  }

  if (!validatePrice(price)) {
    showError(
      "edit-price-error",
      "Le prix doit être un nombre supérieur à zéro.",
    );
    isValid = false;
  } else {
    showError("edit-price-error", "");
  }

  const validImage = await validateImageUrl(image);

  if (!validImage) {
    showError("edit-image-error", "Veuillez saisir une URL d'image valide.");
    isValid = false;
  } else {
    showError("edit-image-error", "");
  }

  return isValid;
}

function showError(elementId, message) {
  document.getElementById(elementId).textContent = message;
}

const plantGrid = document.getElementById("plant-grid");

async function loadPlants() {
  try {
    const savedPlants = localStorage.getItem("plants");

    if (savedPlants !== null) {
      plants = JSON.parse(savedPlants);
    } else {
      const response = await fetch("data/plants.json");

      if (!response.ok) {
        throw new Error("Impossible de charger les plantes.");
      }

      plants = await response.json();

      localStorage.setItem("plants", JSON.stringify(plants));
    }

    applyFilters();

    updateTotalReferences();
    updateStockKPIs();
  } catch (error) {
    console.error("Erreur :", error);

    plantGrid.textContent =
      "Une erreur est survenue lors du chargement des plantes.";
  }
}

function displayPlants(plants) {
  plantGrid.innerHTML = "";

  if (plants.length === 0) {
    const emptyMessage = document.createElement("div");

    emptyMessage.classList.add("empty-state");

    const emoji = document.createElement("span");
    emoji.textContent = "🌱";

    const title = document.createElement("h3");
    title.textContent = "Votre inventaire est vide";

    const description = document.createElement("p");
    description.textContent =
      "Aucune plante n'est disponible pour le moment. Ajoutez votre première plante pour commencer.";

    emptyMessage.append(emoji, title, description);
    plantGrid.appendChild(emptyMessage);

    return;
  }

  plants.forEach((plant) => {
    const card = document.createElement("article");
    card.classList.add("plant-card");

    const image = document.createElement("img");

    image.classList.add("plant-image");
    image.alt = `Image de ${plant.nom}`;

    if (plant.image) {
      image.src = plant.image;
      image.addEventListener("error", () => {
        image.src = "assets/images/plant-placeholder.png";
      });
    } else {
      image.src = "assets/images/plant-placeholder.png";
    }

    const name = document.createElement("h3");
    name.textContent = plant.nom;

    const scientificName = document.createElement("p");
    scientificName.textContent = plant.nomScientifique;

    const category = document.createElement("p");
    category.textContent = `Catégorie : ${plant.categorie}`;

    const exposure = document.createElement("p");
    exposure.textContent = `Exposition : ${plant.exposition}`;

    const quantity = document.createElement("p");
    quantity.textContent = `Quantité : ${plant.quantite}`;

    if (plant.quantite <= 5) {
      const stockWarning = document.createElement("span");

      stockWarning.classList.add("stock-warning");
      stockWarning.textContent = "Stock critique";

      quantity.appendChild(stockWarning);
    }

    const price = document.createElement("p");
    price.textContent = `Prix : ${plant.prix} DH`;

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Modifier";
    editButton.classList.add("edit-button");

    editButton.addEventListener("click", function () {
      openEditForm(plant.id);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Supprimer";
    deleteButton.classList.add("delete-button");

    deleteButton.addEventListener("click", function () {
      const confirmed = confirm(
        `Voulez-vous vraiment supprimer ${plant.nom} ?`,
      );

      if (confirmed) {
        deletePlant(plant.id);
      }
    });

    card.append(
      image,
      name,
      scientificName,
      category,
      exposure,
      quantity,
      price,
      editButton,
      deleteButton,
    );

    plantGrid.appendChild(card);
  });
}

function openEditForm(plantId) {
  const plant = plants.find(function (item) {
    return item.id === plantId;
  });

  if (!plant) {
    return;
  }

  document.getElementById("edit-plant-id").value = plant.id;
  document.getElementById("edit-plant-name").value = plant.nom;
  document.getElementById("edit-plant-scientific-name").value =
    plant.nomScientifique;
  document.getElementById("edit-plant-category").value = plant.categorie;
  document.getElementById("edit-plant-exposure").value = plant.exposition;
  document.getElementById("edit-plant-quantity").value = plant.quantite;
  document.getElementById("edit-plant-price").value = plant.prix;
  document.getElementById("edit-plant-image").value = plant.image;

  const plantElement = document.getElementById("edit-plant");

  plantElement.hidden = false;
  plantElement.scrollIntoView({
    behavior: "smooth",
  });
}

function addPlant() {
  const newPlant = {
    id: crypto.randomUUID(),
    nom: document.getElementById("plant-name").value.trim(),
    nomScientifique: document
      .getElementById("plant-scientific-name")
      .value.trim(),
    categorie: document.getElementById("plant-category").value,
    exposition: document.getElementById("plant-exposure").value,
    quantite: Number(document.getElementById("plant-quantity").value),
    prix: Number(document.getElementById("plant-price").value),
    image: document.getElementById("plant-image").value.trim(),
  };

  plants.push(newPlant);

  savePlants();

  applyFilters();

  updateTotalReferences();

  updateStockKPIs();
}

function updatePlant() {
  const plantId = document.getElementById("edit-plant-id").value;

  const plant = plants.find(function (item) {
    return item.id === plantId;
  });

  if (!plant) {
    return;
  }

  plant.nom = document.getElementById("edit-plant-name").value.trim();
  plant.nomScientifique = document
    .getElementById("edit-plant-scientific-name")
    .value.trim();
  plant.categorie = document.getElementById("edit-plant-category").value;
  plant.exposition = document.getElementById("edit-plant-exposure").value;
  plant.quantite = Number(document.getElementById("edit-plant-quantity").value);
  plant.prix = Number(document.getElementById("edit-plant-price").value);
  plant.image = document.getElementById("edit-plant-image").value.trim();

  savePlants();

  applyFilters();

  updateStockKPIs();

  document.getElementById("edit-plant").hidden = true;
  document.getElementById("edit-plant-form").reset();
}

function deletePlant(plantId) {
  plants = plants.filter(function (plant) {
    return plant.id !== plantId;
  });

  savePlants();

  applyFilters();

  updateTotalReferences();

  updateStockKPIs();
}

restoreControlValues();
loadPlants();

openAddDialogButton.addEventListener("click", function () {
  addPlantDialog.showModal();
});

closeAddDialogButton.addEventListener("click", function () {
  addPlantDialog.close();
});

cancelAddButton.addEventListener("click", function () {
  addPlantDialog.close();
});

plantForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const validForm = await validateForm();

  if (validForm) {
    addPlant();
    plantForm.reset();
    addPlantDialog.close();
  }
});

const cancelEditButton = document.getElementById("cancel-edit");

cancelEditButton.addEventListener("click", function () {
  document.getElementById("edit-plant").hidden = true;
  document.getElementById("edit-plant-form").reset();
});

const editPlantForm = document.getElementById("edit-plant-form");

editPlantForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const validEditForm = await validateEditForm();

  if (validEditForm) {
    updatePlant();
  }
});

function updateTotalReferences() {
  const totalReferences = document.getElementById("total-references");

  totalReferences.textContent = plants.length;
}

function updateStockKPIs() {
  const totalQuantity = plants.reduce(function (total, plant) {
    return total + plant.quantite;
  }, 0);

  const totalValue = plants.reduce(function (total, plant) {
    return total + plant.quantite * plant.prix;
  }, 0);

  document.getElementById("total-quantity").textContent = totalQuantity;

  document.getElementById("total-value").textContent =
    `${totalValue.toFixed(2)} DH`;
}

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

const weatherButton = document.getElementById("weather-button");
const weatherResults = document.getElementById("weather-results");

cityInput.addEventListener("input", saveControlValues);

weatherButton.addEventListener("click", displayWeather);

async function displayWeather() {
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

    retryButton.addEventListener("click", displayWeather);

    weatherResults.append(errorText, retryButton);
  }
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

function applyFilters() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filteredPlants = plants.filter(function (plant) {
    const matchesSearch =
      plant.nom.toLowerCase().includes(searchTerm) ||
      plant.nomScientifique.toLowerCase().includes(searchTerm);

    const matchesCategory =
      selectedCategory === "" || plant.categorie === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (filteredPlants.length === 0 && plants.length > 0) {
    plantGrid.innerHTML = "";
    pagination.innerHTML = "";

    const noResults = document.createElement("div");
    noResults.classList.add("empty-state");

    const emoji = document.createElement("span");
    emoji.textContent = "🔍";

    const title = document.createElement("h3");
    title.textContent = "Aucun résultat trouvé";

    const description = document.createElement("p");
    description.textContent =
      "Aucune plante ne correspond à votre recherche. Essayez de modifier vos critères.";

    noResults.append(emoji, title, description);
    plantGrid.appendChild(noResults);

    return;
  }

  const sortedPlants = sortPlants(filteredPlants);

  const totalPages = Math.ceil(sortedPlants.length / itemsPerPage);

  if (currentPage > totalPages) {
    currentPage = Math.max(1, totalPages);
  }

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPlants = sortedPlants.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  displayPlants(paginatedPlants);
  displayPagination(totalPages);
}

function displayPagination(totalPages) {
  pagination.innerHTML = "";

  if (totalPages <= 1) {
    return;
  }

  const previousButton = document.createElement("button");
  previousButton.textContent = "Précédent";
  previousButton.disabled = currentPage === 1;

  previousButton.addEventListener("click", function () {
    currentPage--;
    applyFilters();
  });

  pagination.appendChild(previousButton);

  // Page number buttons
  for (let page = 1; page <= totalPages; page++) {
    const pageButton = document.createElement("button");
    pageButton.textContent = page;

    if (page === currentPage) {
      pageButton.classList.add("active");
      pageButton.setAttribute("aria-current", "page");
    }

    pageButton.addEventListener("click", function () {
      currentPage = page;
      applyFilters();
    });

    pagination.appendChild(pageButton);
  }

  const nextButton = document.createElement("button");
  nextButton.textContent = "Suivant";
  nextButton.disabled = currentPage === totalPages;

  nextButton.addEventListener("click", function () {
    currentPage++;
    applyFilters();
  });

  pagination.appendChild(nextButton);
}

function sortPlants(plantsToSort) {
  const sortedPlants = [...plantsToSort];

  switch (sortSelect.value) {
    case "name-asc":
      sortedPlants.sort(function (a, b) {
        return a.nom.localeCompare(b.nom, "fr");
      });
      break;

    case "name-desc":
      sortedPlants.sort(function (a, b) {
        return b.nom.localeCompare(a.nom, "fr");
      });
      break;

    case "price-asc":
      sortedPlants.sort(function (a, b) {
        return a.prix - b.prix;
      });
      break;

    case "price-desc":
      sortedPlants.sort(function (a, b) {
        return b.prix - a.prix;
      });
      break;

    case "quantity":
      sortedPlants.sort(function (a, b) {
        return a.quantite - b.quantite;
      });
      break;
  }

  return sortedPlants;
}

searchInput.addEventListener("input", function () {
  currentPage = 1;
  applyFilters();
  saveControlValues();
});

categoryFilter.addEventListener("change", function () {
  currentPage = 1;
  applyFilters();
  saveControlValues();
});

sortSelect.addEventListener("change", function () {
  currentPage = 1;
  applyFilters();
  saveControlValues();
});

function savePlants() {
  localStorage.setItem("plants", JSON.stringify(plants));
}

function saveControlValues() {
  sessionStorage.setItem("cityInput", cityInput.value);
  sessionStorage.setItem("searchInput", searchInput.value);
  sessionStorage.setItem("categoryFilter", categoryFilter.value);
  sessionStorage.setItem("sortSelect", sortSelect.value);
}

function restoreControlValues() {
  const cityInputSessionStorage = sessionStorage.getItem("cityInput");
  const searchInputSessionStorage = sessionStorage.getItem("searchInput");
  const categoryFilterSessionStorage = sessionStorage.getItem("categoryFilter");
  const sortSelectSessionStorage = sessionStorage.getItem("sortSelect");

  if (cityInputSessionStorage !== null) cityInput.value = cityInputSessionStorage;
  if (searchInputSessionStorage !== null) searchInput.value = searchInputSessionStorage;
  if (categoryFilterSessionStorage !== null)
    categoryFilter.value = categoryFilterSessionStorage;
  if (sortSelectSessionStorage !== null) sortSelect.value = sortSelectSessionStorage;
}
