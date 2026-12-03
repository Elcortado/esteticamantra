const laserParams = new URLSearchParams(location.search);
const laserZoneKey = laserParams.get("zona") || "superior";
const laserZone = LASER_ZONES[laserZoneKey] || LASER_ZONES.superior;
const laserWhatsapp = "543625181576";
const laserMessage = treatment => encodeURIComponent(`Hola Mantra! Quiero solicitar un turno de depilación láser para ${treatment} (${laserZone.title}).`);

document.title = `${laserZone.title} · Depilación láser · Mantra`;
document.querySelector("#zoneTitle").textContent = laserZone.title;
document.querySelector("#zoneHeading").textContent = laserZone.title;
document.querySelector("#zoneIntro").textContent = laserZone.intro;
const laserZoneImage = document.querySelector("#zoneImage");
laserZoneImage.src = laserZone.image;
laserZoneImage.alt = laserZone.title;

document.querySelector("#laserTreatmentGrid").innerHTML = laserZone.items.map((item, index) => {
  const href = `https://wa.me/${laserWhatsapp}?text=${laserMessage(item.n)}`;
  return `<article class="laser-treatment-card" style="--delay:${index * .035}s"><div class="laser-treatment-card__image"><img src="${item.i}" alt="${item.n}" loading="lazy"><span class="laser-treatment-card__index">${String(index + 1).padStart(2, "0")}</span></div><div class="laser-treatment-card__body"><h3>${item.n}</h3><p>${item.d}</p><div class="laser-prices"><div><span>Precio de lista</span><strong>${item.list}</strong></div><div class="laser-prices__cash"><span>En efectivo</span><strong>${item.cash}</strong></div></div><a class="btn laser-treatment-card__button" href="${href}" target="_blank" rel="noopener">Solicitar turno <span aria-hidden="true">↗</span></a></div></article>`;
}).join("");
