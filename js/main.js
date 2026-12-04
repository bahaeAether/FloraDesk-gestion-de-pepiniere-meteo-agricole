import { displayWeather } from "./weather.js";

import { validateForm, validateEditForm } from "./validation.js";

import { applyInventoryFilters, resetCurrentPage } from "./inventory.js";

import {
  plants,
  loadPlants,
  displayPlants,
  openEditForm,
  addPlant,
  updatePlant,
  deletePlant,
  updateTotalReferences,
  updateStockKPIs,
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

function setupEventListeners() {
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
      addPlant(
        savePlants,
        applyFilters,
        updateTotalReferences,
        updateStockKPIs,
      );

      plantForm.reset();
      addPlantDialog.close();
    }
  });

  cancelEditButton.addEventListener("click", function () {
    document.getElementById("edit-plant").hidden = true;
    editPlantForm.reset();
  });

  editPlantForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const validEditForm = await validateEditForm(plants);

    if (validEditForm) {
      updatePlant(savePlants, applyFilters, updateStockKPIs);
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

function initializeApp() {
  restoreControlValues(cityInput, searchInput, categoryFilter, sortSelect);

  loadPlants(plantGrid, applyFilters, updateTotalReferences, updateStockKPIs);
}

setupEventListeners();
initializeApp();
