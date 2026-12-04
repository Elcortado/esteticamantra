const navToggle=document.querySelector(".nav-toggle"),mainNav=document.querySelector(".nav__links");
const footerHtml=`<div class="wrap"><div class="fg"><div class="footer-brand"><img src="assets/img/logo-mantra.jpg" alt="Logo Mantra" class="footer-brand__logo"><div><h3>Mantra · Estética Integral</h3><p>Tu espacio de belleza y bienestar.</p></div></div><div><h3>Dónde estamos</h3><p>Avenida Argentina 596, Neuquén, Argentina, 8300<br>WhatsApp +54 299 405-8587</p></div><div><h3>Horarios</h3><p>Lun a vie: 9 a 19 h<br>Sábados: 9 a 13 h</p></div><div class="footer-social"><h3>Seguinos</h3><div class="social-links"><a class="social-link social-link--facebook" href="https://www.facebook.com/EsteticaMantraNeuquen" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-3.3 0-5 1.7-5 5v3H6v4h3v8h4v-8h3.3l.7-4H13V9c0-.6.4-1 1-1Z"></path></svg><span class="sr-only">Facebook</span></a><a class="social-link social-link--instagram" href="https://www.instagram.com/esteticamantraneuquen/?hl=es-la" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle class="social-dot" cx="17.5" cy="6.5" r="1"></circle></svg><span class="sr-only">Instagram</span></a></div></div></div><div class="footer-bottom"><p class="site-credit">Desarrollado por <strong>Tecnova Web</strong></p></div></div>`;
document.querySelectorAll("footer").forEach(footer=>{footer.id=footer.id||"contacto";footer.innerHTML=footerHtml});
const mapFrame=document.querySelector(".map-frame iframe");
if(mapFrame){mapFrame.src="https://www.google.com/maps?q=-38.9487377,-68.059494&z=17&output=embed";mapFrame.title="Ubicación de Mantra Estética Integral en Avenida Argentina 596, Neuquén"}
const mapFooter=document.querySelector(".map-card__footer");
if(mapFooter)mapFooter.innerHTML=`<p>Avenida Argentina 596, Neuquén, Argentina, 8300</p><div class="map-links"><a href="https://www.google.com/maps/search/?api=1&query=-38.9487377,-68.059494" target="_blank" rel="noopener">Google Maps ↗</a><a href="https://maps.apple.com/?address=Avenida%20Argentina%20596,%20Neuqu%C3%A9n,%20Argentina,%208300&ll=-38.9487377,-68.059494&q=Mantra%20Est%C3%A9tica" target="_blank" rel="noopener">Apple Maps ↗</a></div>`;
document.title=document.title.replace(/Vitali/gi,"Mantra");
const brandText=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),brandNodes=[];
while(brandText.nextNode())brandNodes.push(brandText.currentNode);
brandNodes.forEach(node=>{if(/Vitali/i.test(node.nodeValue))node.nodeValue=node.nodeValue.replace(/Vitali/gi,"Mantra")});
document.querySelectorAll(".brand").forEach(el=>el.setAttribute("aria-label","Mantra, volver al inicio"));
if(navToggle&&mainNav&&!document.querySelector("#form")){
 const closeMenu=()=>{navToggle.classList.remove("is-open");mainNav.classList.remove("is-open");navToggle.setAttribute("aria-expanded","false");navToggle.setAttribute("aria-label","Abrir menú")};
 navToggle.addEventListener("click",()=>{const open=!mainNav.classList.contains("is-open");navToggle.classList.toggle("is-open",open);mainNav.classList.toggle("is-open",open);navToggle.setAttribute("aria-expanded",String(open));navToggle.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú")});
 mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
 document.addEventListener("keydown",event=>{if(event.key==="Escape")closeMenu()});
}
if(document.querySelector(".service-detail")){
 const dataScript=document.createElement("script");
 dataScript.src="service-data.js";
 dataScript.onload=()=>{const pageScript=document.createElement("script");pageScript.src="service-page.js";document.body.appendChild(pageScript)};
 document.head.appendChild(dataScript);
}
