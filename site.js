const navToggle=document.querySelector(".nav-toggle"),mainNav=document.querySelector(".nav__links");
document.title=document.title.replace(/Vitali/gi,"Mantra");
const brandText=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),brandNodes=[];
while(brandText.nextNode())brandNodes.push(brandText.currentNode);
brandNodes.forEach(node=>{if(/Vitali/i.test(node.nodeValue))node.nodeValue=node.nodeValue.replace(/Vitali/gi,"Mantra")});
document.querySelectorAll(".brand").forEach(el=>el.setAttribute("aria-label","Mantra, volver al inicio"));
if(navToggle&&mainNav){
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
