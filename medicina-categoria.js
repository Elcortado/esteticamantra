const medicineParams = new URLSearchParams(location.search);
const medicineCategoryKey = medicineParams.get("categoria") || "armonizacion-facial";
const medicineCategory = MEDICINA_CATEGORIES.find(category => category.id === medicineCategoryKey) || MEDICINA_CATEGORIES[0];

document.title = `${medicineCategory.title} · Medicina Estética · Mantra`;
document.querySelector("#medicalCategoryTitle").textContent = medicineCategory.title;
document.querySelector("#medicalCategoryHeading").textContent = medicineCategory.title;
document.querySelector("#medicalCategoryIntro").textContent = medicineCategory.intro;

const medicineCategoryImage = document.querySelector("#medicalCategoryImage");
medicineCategoryImage.src = medicineCategory.items[0].i;
medicineCategoryImage.alt = medicineCategory.title;

document.querySelector("#medicalTreatmentGrid").innerHTML = medicineCategory.items.map((item, index) => `<article class="laser-treatment-card" style="--delay:${index * .035}s"><div class="laser-treatment-card__image"><img src="${item.i}" alt="${item.n}" loading="lazy"><span class="laser-treatment-card__index">${String(index + 1).padStart(2, "0")}</span></div><div class="laser-treatment-card__body"><h3>${item.n}</h3><p>${item.d}</p><div class="laser-prices"><div><span>Precio de lista</span><strong>${item.list}</strong></div><div class="laser-prices__cash"><span>En efectivo</span><strong>${item.cash}</strong></div></div><a class="btn laser-treatment-card__button" href="index.html#consulta">Consultar tratamiento <span aria-hidden="true">↗</span></a></div></article>`).join("");
