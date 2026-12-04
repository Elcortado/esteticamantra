const facialParams = new URLSearchParams(location.search);
const facialCategoryKey = facialParams.get("categoria") || "higienes";
const facialCategory = FACIAL_CATEGORIES.find(category => category.id === facialCategoryKey) || FACIAL_CATEGORIES[0];

document.title = `${facialCategory.title} · Tratamientos faciales · Mantra`;
document.querySelector("#facialCategoryTitle").textContent = facialCategory.title;
document.querySelector("#facialCategoryHeading").textContent = facialCategory.title;
document.querySelector("#facialCategoryIntro").textContent = facialCategory.intro;

const facialCategoryImage = document.querySelector("#facialCategoryImage");
facialCategoryImage.src = facialCategory.image;
facialCategoryImage.alt = facialCategory.title;

const facialNote = document.querySelector("#facialCategoryNote");
if (facialCategory.note) {
  facialNote.innerHTML = `<strong>Importante:</strong> ${facialCategory.note} Los valores promocionales corresponden al pago en efectivo de contado.`;
}

document.querySelector("#facialTreatmentGrid").innerHTML = facialCategory.items.map((item, index) => `<article class="laser-treatment-card" style="--delay:${index * .035}s"><div class="laser-treatment-card__image"><img src="${item.i}" alt="${item.n}" loading="lazy"><span class="laser-treatment-card__index">${String(index + 1).padStart(2, "0")}</span></div><div class="laser-treatment-card__body"><h3>${item.n}</h3><p>${item.d}</p><div class="laser-prices"><div><span>Precio de lista</span><strong>${item.list}</strong></div><div class="laser-prices__cash"><span>En efectivo</span><strong>${item.cash}</strong></div></div><a class="btn laser-treatment-card__button" href="index.html#consulta">Consultar tratamiento <span aria-hidden="true">↗</span></a></div></article>`).join("");
