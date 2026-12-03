const medicalGrid = document.querySelector("#medicalCategoryGrid");

if (medicalGrid) {
  medicalGrid.innerHTML = MEDICINA_CATEGORIES.map((category, index) => `<article class="laser-category-card medical-category-card"><div class="laser-category-card__image"><img src="${category.items[0].i}" alt="${category.title}" loading="lazy"></div><div class="laser-category-card__body"><span class="laser-category-card__number">${String(index + 1).padStart(2, "0")}</span><h3>${category.title}</h3><p>${category.intro}</p><a class="btn" href="medicina-categoria.html?categoria=${category.id}">Ver tratamientos <span aria-hidden="true">↗</span></a></div></article>`).join("");
}
