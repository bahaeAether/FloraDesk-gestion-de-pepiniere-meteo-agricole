export function savePlants(plants) {
  localStorage.setItem("plants", JSON.stringify(plants));
}

export function saveControlValues(
  cityInput,
  searchInput,
  categoryFilter,
  sortSelect,
) {
  sessionStorage.setItem("cityInput", cityInput.value);
  sessionStorage.setItem("searchInput", searchInput.value);
  sessionStorage.setItem("categoryFilter", categoryFilter.value);
  sessionStorage.setItem("sortSelect", sortSelect.value);
}

export function restoreControlValues(
  cityInput,
  searchInput,
  categoryFilter,
  sortSelect,
) {
  const city = sessionStorage.getItem("cityInput");
  const search = sessionStorage.getItem("searchInput");
  const category = sessionStorage.getItem("categoryFilter");
  const sort = sessionStorage.getItem("sortSelect");

  if (city !== null) cityInput.value = city;
  if (search !== null) searchInput.value = search;
  if (category !== null) categoryFilter.value = category;
  if (sort !== null) sortSelect.value = sort;
}
