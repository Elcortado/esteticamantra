const corporalParams = new URLSearchParams(location.search);
const corporalCategoryKey = corporalParams.get("categoria") || "aparatologia-corporal";
const corporalCategory = CORPORAL_CATEGORIES.find(category => category.id === corporalCategoryKey) || CORPORAL_CATEGORIES[0];

document.title = `${corporalCategory.title} · Tratamientos corporales · Mantra`;
document.querySelector("#corporalCategoryTitle").textContent = corporalCategory.title;
document.querySelector("#corporalCategoryHeading").textContent = corporalCategory.title;
document.querySelector("#corporalCategoryIntro").textContent = corporalCategory.intro;

const corporalCategoryImage = document.querySelector("#corporalCategoryImage");
corporalCategoryImage.src = corporalCategory.image;
corporalCategoryImage.alt = corporalCategory.title;

const corporalNote = document.querySelector("#corporalCategoryNote");
if (corporalCategory.note) {
  corporalNote.innerHTML = `<strong>Importante:</strong> ${corporalCategory.note} Los valores promocionales corresponden al pago en efectivo de contado.`;
}

document.querySelector("#corporalTreatmentGrid").innerHTML = corporalCategory.items.map((item, index) => `<article class="laser-treatment-card" style="--delay:${index * .035}s"><div class="laser-treatment-card__image"><img src="${item.i}" alt="${item.n}" loading="lazy"><span class="laser-treatment-card__index">${String(index + 1).padStart(2, "0")}</span></div><div class="laser-treatment-card__body"><h3>${item.n}</h3><p>${item.d}</p><div class="laser-prices"><div><span>Precio de lista</span><strong>${item.list}</strong></div><div class="laser-prices__cash"><span>En efectivo</span><strong>${item.cash}</strong></div></div><a class="btn laser-treatment-card__button" href="index.html#consulta">Consultar tratamiento <span aria-hidden="true">↗</span></a></div></article>`).join("");
