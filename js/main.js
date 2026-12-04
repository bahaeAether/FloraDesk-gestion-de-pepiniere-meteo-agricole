import { displayWeather } from "./weather.js";

import { validateForm, validateEditForm } from "./validation.js";

import { applyInventoryFilters, resetCurrentPage } from "./inventory.js";

import {
  plants,
  loadPlants,
  updateTotalReferences,
  updateStockKPIs,
  deletePlant,
  displayPlants,
} from "./plants.js";

import {
  savePlants,
  saveControlValues,
  restoreControlValues,
} from "./storage.js";

const cityInput = document.getElementById("city-input");
const weatherButton = document.getElementById("weather-button");
const weatherResults = document.getElementById("weather-results");

const addPlantDialog = document.getElementById("add-plant-dialog");
const plantForm = document.getElementById("plant-form");
const openAddDialogButton = document.getElementById("open-add-dialog");
const closeAddDialogButton = document.getElementById("close-add-dialog");
const cancelAddButton = document.getElementById("cancel-add");

const editPlantForm = document.getElementById("edit-plant-form");
const cancelEditButton = document.getElementById("cancel-edit");

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-select");

const plantGrid = document.getElementById("plant-grid");
const pagination = document.getElementById("pagination");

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

  const validForm = await validateForm(plants);

  if (validForm) {
    addPlant();
    plantForm.reset();
    addPlantDialog.close();
  }
});

cancelEditButton.addEventListener("click", function () {
  document.getElementById("edit-plant").hidden = true;
  document.getElementById("edit-plant-form").reset();
});

editPlantForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const validEditForm = await validateEditForm(plants);

  if (validEditForm) {
    updatePlant();
  }
});

cityInput.addEventListener("input", function () {
  saveControlValues(cityInput, searchInput, categoryFilter, sortSelect);
});

searchInput.addEventListener("input", function () {
  resetCurrentPage();
  applyFilters();
  saveControlValues(cityInput, searchInput, categoryFilter, sortSelect);
});

categoryFilter.addEventListener("change", function () {
  resetCurrentPage();
  applyFilters();
  saveControlValues(cityInput, searchInput, categoryFilter, sortSelect);
});

sortSelect.addEventListener("change", function () {
  resetCurrentPage();
  applyFilters();
  saveControlValues(cityInput, searchInput, categoryFilter, sortSelect);
});

weatherButton.addEventListener("click", function () {
  displayWeather(cityInput, weatherResults);
});

restoreControlValues(cityInput, searchInput, categoryFilter, sortSelect);
loadPlants(plantGrid, applyFilters, updateTotalReferences, updateStockKPIs);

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

  savePlants(plants);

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

  savePlants(plants);

  applyFilters();

  updateStockKPIs();

  document.getElementById("edit-plant").hidden = true;
  document.getElementById("edit-plant-form").reset();
}

function applyFilters() {
  applyInventoryFilters(
    plants,
    searchInput,
    categoryFilter,
    sortSelect,
    plantGrid,
    pagination,
    function (plantsToDisplay) {
      displayPlants(
        plantsToDisplay,
        plantGrid,
        openEditForm,
        deletePlant,
        applyFilters,
        updateTotalReferences,
        updateStockKPIs,
      );
    },
  );
}
