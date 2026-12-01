const plantGrid = document.getElementById("plant-grid");

async function loadPlants() {
  try {
    const response = await fetch("data/plants.json");

    if (!response.ok) {
      throw new Error("Impossible de charger les plantes.");
    }

    const plants = await response.json();

    displayPlants(plants);
  } catch (error) {
    console.error("Erreur :", error);

    plantGrid.textContent =
      "Une erreur est survenue lors du chargement des plantes.";
  }
}


function displayPlants(plants) {
    plantGrid.innerHTML = "";

    plants.forEach(plant => {
        const card = document.createElement("article");
        card.classList.add("plant-card");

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

        const price = document.createElement("p");
        price.textContent = `Prix : ${plant.prix} DH`;

        card.append(
            name,
            scientificName,
            category,
            exposure,
            quantity,
            price
        );

        plantGrid.appendChild(card);
    });
}

loadPlants();
