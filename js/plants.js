export let plants = [];

export async function loadPlants(
  plantGrid,
  applyFilters,
  updateTotalReferences,
  updateStockKPIs,
) {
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

export function updateTotalReferences() {
  const totalReferences = document.getElementById("total-references");

  totalReferences.textContent = plants.length;
}

export function updateStockKPIs() {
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

export function deletePlant(
  plantId,
  applyFilters,
  updateTotalReferences,
  updateStockKPIs,
) {
  plants = plants.filter(function (plant) {
    return plant.id !== plantId;
  });

  localStorage.setItem("plants", JSON.stringify(plants));

  applyFilters();

  updateTotalReferences();
  updateStockKPIs();
}

export function displayPlants(
  plantsToDisplay,
  plantGrid,
  openEditForm,
  deletePlant,
  applyFilters,
  updateTotalReferences,
  updateStockKPIs,
) {
  plantGrid.innerHTML = "";

  if (plantsToDisplay.length === 0) {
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

  plantsToDisplay.forEach((plant) => {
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
        deletePlant(
          plant.id,
          applyFilters,
          updateTotalReferences,
          updateStockKPIs,
        );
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

export function openEditForm(plantId) {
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

export function addPlant(
  savePlants,
  applyFilters,
  updateTotalReferences,
  updateStockKPIs,
) {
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

export function updatePlant(savePlants, applyFilters, updateStockKPIs) {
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
