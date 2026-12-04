let currentPage = 1;

const itemsPerPage = 12;

export function resetCurrentPage() {
  currentPage = 1;
}

export function applyInventoryFilters(
  plants,
  searchInput,
  categoryFilter,
  sortSelect,
  plantGrid,
  pagination,
  displayPlants,
) {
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

  const sortedPlants = sortPlants(filteredPlants, sortSelect);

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
  displayPagination(
    totalPages,
    plants,
    searchInput,
    categoryFilter,
    sortSelect,
    plantGrid,
    pagination,
    displayPlants,
  );
}

function displayPagination(
  totalPages,
  plants,
  searchInput,
  categoryFilter,
  sortSelect,
  plantGrid,
  pagination,
  displayPlants,
) {
  pagination.innerHTML = "";

  if (totalPages <= 1) {
    return;
  }

  const previousButton = document.createElement("button");
  previousButton.textContent = "Précédent";
  previousButton.disabled = currentPage === 1;

  previousButton.addEventListener("click", function () {
    currentPage--;

    applyInventoryFilters(
      plants,
      searchInput,
      categoryFilter,
      sortSelect,
      plantGrid,
      pagination,
      displayPlants,
    );
  });

  pagination.appendChild(previousButton);

  for (let page = 1; page <= totalPages; page++) {
    const pageButton = document.createElement("button");
    pageButton.textContent = page;

    if (page === currentPage) {
      pageButton.classList.add("active");
      pageButton.setAttribute("aria-current", "page");
    }

    pageButton.addEventListener("click", function () {
      currentPage = page;

      applyInventoryFilters(
        plants,
        searchInput,
        categoryFilter,
        sortSelect,
        plantGrid,
        pagination,
        displayPlants,
      );
    });

    pagination.appendChild(pageButton);
  }

  const nextButton = document.createElement("button");
  nextButton.textContent = "Suivant";
  nextButton.disabled = currentPage === totalPages;

  nextButton.addEventListener("click", function () {
    currentPage++;

    applyInventoryFilters(
      plants,
      searchInput,
      categoryFilter,
      sortSelect,
      plantGrid,
      pagination,
      displayPlants,
    );
  });

  pagination.appendChild(nextButton);
}

function sortPlants(plantsToSort, sortSelect) {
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
