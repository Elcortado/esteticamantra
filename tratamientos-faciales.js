const facialGrid = document.querySelector("#facialCategoryGrid");

if (facialGrid) {
  facialGrid.innerHTML = FACIAL_CATEGORIES.map((category, index) => `<article class="laser-category-card facial-category-card"><div class="laser-category-card__image"><img src="${category.image}" alt="${category.title}" loading="lazy"></div><div class="laser-category-card__body"><span class="laser-category-card__number">${String(index + 1).padStart(2, "0")}</span><h3>${category.title}</h3><p>${category.intro}</p><a class="btn" href="facial-categoria.html?categoria=${category.id}">Ver tratamientos <span aria-hidden="true">↗</span></a></div></article>`).join("");
}
