import { displayWeather } from "./weather.js";

import { validateForm, validateEditForm } from "./validation.js";

import {
  savePlants,
  saveControlValues,
  restoreControlValues,
} from "./storage.js";

let plants = [];

const itemsPerPage = 12;
let currentPage = 1;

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
  currentPage = 1;
  applyFilters();
  saveControlValues(cityInput, searchInput, categoryFilter, sortSelect);
});

categoryFilter.addEventListener("change", function () {
  currentPage = 1;
  applyFilters();
  saveControlValues(cityInput, searchInput, categoryFilter, sortSelect);
});

sortSelect.addEventListener("change", function () {
  currentPage = 1;
  applyFilters();
  saveControlValues(cityInput, searchInput, categoryFilter, sortSelect);
});

weatherButton.addEventListener("click", function () {
  displayWeather(cityInput, weatherResults);
});

restoreControlValues(cityInput, searchInput, categoryFilter, sortSelect);
loadPlants();

function showError(elementId, message) {
  document.getElementById(elementId).textContent = message;
}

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

function deletePlant(plantId) {
  plants = plants.filter(function (plant) {
    return plant.id !== plantId;
  });

  savePlants(plants);

  applyFilters();

  updateTotalReferences();

  updateStockKPIs();
}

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
