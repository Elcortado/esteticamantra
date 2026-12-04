const LASER_COMBOS = [
  { n: "Piernas enteras + cavado + axilas", d: "Una combinación completa para trabajar tres zonas en una misma experiencia.", list: "$ 162.000", cash: "$ 135.000", tag: "Más elegido", i: "assets/img/depilacionPiernaEntera.jpg" },
  { n: "½ piernas + cavado + axilas", d: "Ideal si querés combinar media pierna con dos zonas íntimas y prácticas.", list: "$ 138.000", cash: "$ 115.000", tag: "Combo", i: "assets/img/deílacionmediaPierna.jpg" },
  { n: "Piernas + cavado", d: "Dos zonas que se complementan para una rutina de depilación más simple.", list: "$ 138.000", cash: "$ 115.000", tag: "Combo", i: "assets/img/depilacionPiernaEntera.jpg" },
  { n: "Cavado + axilas", d: "Una opción rápida y funcional para sumar dos zonas de alta demanda.", list: "$ 90.000", cash: "$ 75.000", tag: "Práctico", i: "assets/img/deílaciónAxilas.jpg" },
  { n: "Pecho + abdomen", d: "Tratamiento combinado para acompañar el cuidado de la zona frontal del cuerpo.", list: "$ 102.000", cash: "$ 85.000", tag: "Combo", i: "assets/img/manosPies.jpg" },
  { n: "Espalda + hombros", d: "Cobertura superior amplia para trabajar espalda y hombros en conjunto.", list: "$ 102.000", cash: "$ 85.000", tag: "Combo", i: "assets/img/manosPies.jpg" },
  { n: "Bozo + mentón", d: "Una combinación facial para mantener dos zonas delicadas suaves y prolijas.", list: "$ 50.400", cash: "$ 42.000", tag: "Facial", i: "assets/img/depilacionLabiosuperior.jpg" }
];

const laserCombosTrack = document.querySelector("#laserCombosTrack");
const laserCombosCarousel = document.querySelector("#laserCombosCarousel");
const laserCombosDots = document.querySelector("#laserCombosDots");
const laserCombosPrev = document.querySelector("#laserCombosPrev");
const laserCombosNext = document.querySelector("#laserCombosNext");

if (laserCombosCarousel && laserCombosTrack && laserCombosDots && laserCombosPrev && laserCombosNext) {
  laserCombosTrack.innerHTML = LASER_COMBOS.map((combo, index) => `<article class="laser-combo-card"><div class="laser-combo-card__accent"></div><div class="laser-combo-card__image"><img src="${combo.i}" alt="${combo.n}" loading="lazy"></div><div class="laser-combo-card__body"><span class="laser-combo-card__tag">${combo.tag}</span><span class="laser-combo-card__index">${String(index + 1).padStart(2, "0")}</span><h3>${combo.n}</h3><p>${combo.d}</p><div class="laser-combo-card__prices"><div><span>Precio de lista</span><strong>${combo.list}</strong></div><div class="laser-combo-card__cash"><span>En efectivo</span><strong>${combo.cash}</strong></div></div><p class="laser-combo-card__note">Valor por sesión y por persona.</p><a class="btn laser-combo-card__button" href="index.html#reservas">Solicitar turno <span aria-hidden="true">↗</span></a></div></article>`).join("");
  const cards = [...laserCombosTrack.children];
  let comboIndex = 0;
  const visibleCombos = () => window.innerWidth <= 760 ? 1 : window.innerWidth <= 940 ? 2 : 3;
  const maxComboIndex = () => Math.max(0, cards.length - visibleCombos());
  const updateDots = () => {
    const total = maxComboIndex() + 1;
    comboIndex = Math.min(comboIndex, total - 1);
    laserCombosDots.innerHTML = Array.from({length: total}, (_, i) => `<button type="button" role="tab" aria-label="Ir al grupo de combos ${i + 1}" aria-selected="${i === comboIndex}" data-slide="${i}"></button>`).join("");
    laserCombosDots.querySelectorAll("button").forEach(dot => dot.addEventListener("click", () => { comboIndex = Number(dot.dataset.slide); updateCarousel(); }));
  };
  const updateCarousel = () => {
    const cardWidth = cards[0]?.getBoundingClientRect().width || 0;
    const gap = parseFloat(getComputedStyle(laserCombosTrack).gap) || 20;
    comboIndex = Math.min(comboIndex, maxComboIndex());
    laserCombosTrack.style.transform = `translate3d(-${comboIndex * (cardWidth + gap)}px,0,0)`;
    laserCombosPrev.disabled = comboIndex === 0;
    laserCombosNext.disabled = comboIndex === maxComboIndex();
    laserCombosDots.querySelectorAll("button").forEach((dot, i) => dot.setAttribute("aria-selected", String(i === comboIndex)));
  };
  const goToCombo = index => { const max = maxComboIndex(); comboIndex = index > max ? 0 : index < 0 ? max : index; updateCarousel(); };
  let autoplayTimer;
  const stopAutoplay = () => { clearInterval(autoplayTimer); autoplayTimer = undefined; };
  const startAutoplay = () => {
    stopAutoplay();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    autoplayTimer = setInterval(() => goToCombo(comboIndex + 1), 4800);
  };
  const moveManually = direction => { goToCombo(comboIndex + direction); startAutoplay(); };
  laserCombosPrev.addEventListener("click", () => moveManually(-1));
  laserCombosNext.addEventListener("click", () => moveManually(1));
  laserCombosCarousel.addEventListener("mouseenter", stopAutoplay);
  laserCombosCarousel.addEventListener("mouseleave", startAutoplay);
  laserCombosCarousel.addEventListener("focusin", stopAutoplay);
  laserCombosCarousel.addEventListener("focusout", event => {
    if (!laserCombosCarousel.contains(event.relatedTarget)) startAutoplay();
  });
  updateDots();
  updateCarousel();
  startAutoplay();
  window.addEventListener("resize", () => { updateDots(); updateCarousel(); startAutoplay(); });
}
