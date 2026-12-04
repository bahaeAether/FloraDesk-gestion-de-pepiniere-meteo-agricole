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
    "Plante d'intérieur",
    "Aromatique",
    "Arbre fruitier",
    "Succulente",
    "Plante ornementale",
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

function showError(elementId, message) {
  document.getElementById(elementId).textContent = message;
}

export async function validateForm(plants) {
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

  const nameExists = plants.some((plant) => plant.nom === name);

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

  const scientificNameExists = plants.some(
    (plant) => plant.nomScientifique === scientificName,
  );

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

export async function validateEditForm(plants) {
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
      "edit-name-error",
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
      "edit-scientific-name-error",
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
