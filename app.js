const $=s=>document.querySelector(s),p2=n=>String(n).padStart(2,"0");
document.title=document.title.replace(/Vitali/gi,"Mantra");
const brandText=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),brandNodes=[];
while(brandText.nextNode())brandNodes.push(brandText.currentNode);
brandNodes.forEach(node=>{if(/Vitali/i.test(node.nodeValue))node.nodeValue=node.nodeValue.replace(/Vitali/gi,"Mantra")});
const key=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const MES=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const today=new Date();today.setHours(0,0,0,0);
const maxD=new Date(today);maxD.setDate(maxD.getDate()+CONFIG.diasAdelante);
let SERVICIOS=CONFIG.servicios,PROS=CONFIG.profesionales;
const SERVICE_META=Object.fromEntries(CONFIG.servicios.map(s=>[s.n,s]));
const proDe=id=>PROS.find(p=>p.id===id)||PROS[0];
let view=new Date(today.getFullYear(),today.getMonth(),1),selD=null,selT=null,selP=null,selE=null,selTr=null,booked={};
const demo=firebaseConfig.apiKey.startsWith("TU_");
let db,F,unsub=null,fbReady=null,tok=0;

$("#waFlot").href="https://wa.me/"+CONFIG.whatsapp;
const renderServices=()=>{
 const target=$("#cats");
 if(!target)return;
 target.innerHTML=SERVICIOS.map((service,i)=>{
  const s={...(SERVICE_META[service.n]||{}),...service};
  const slug=s.slug||String(s.n).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g,"-");
  const image=s.image||`assets/img/${slug}.svg`;
  const href=s.link||`${slug}.html`,linkLabel=s.linkLabel||"Ver servicio";
  const desc=s.desc||s.items?.join(" · ")||"Tratamientos pensados para vos.";
  return `<article class="card service-card" style="--delay:${i*.07}s"><a class="service-card__image" href="${href}" aria-label="${linkLabel} de ${s.n}"><img src="${image}" alt="Imagen demostrativa de ${s.n}" loading="lazy"><span class="service-card__index">${String(i+1).padStart(2,"0")}</span></a><div class="service-card__body"><h3>${s.n}</h3><p>${desc}</p><a class="btn service-card__link" href="${href}">${linkLabel} <span aria-hidden="true">↗</span></a></div></article>`;
 }).join("");
};
renderServices();

/* Menú responsive */
const navToggle=$("#navToggle"),mainNav=$("#mainNav");
if(navToggle&&mainNav){
 const closeMenu=()=>{navToggle.classList.remove("is-open");mainNav.classList.remove("is-open");navToggle.setAttribute("aria-expanded","false");navToggle.setAttribute("aria-label","Abrir menú")};
 navToggle.onclick=()=>{const open=!mainNav.classList.contains("is-open");navToggle.classList.toggle("is-open",open);mainNav.classList.toggle("is-open",open);navToggle.setAttribute("aria-expanded",String(open));navToggle.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú")};
 mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
 document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
}

/* El CTA de reserva siempre debe llevar al calendario, también en el menú móvil. */
document.querySelectorAll('a[href="#reservas"]').forEach(link=>{
 link.addEventListener("click",e=>{
  const reservas=$("#reservas");
  if(!reservas)return;
  e.preventDefault();
  history.pushState(null,"","#reservas");
  reservas.scrollIntoView({behavior:"smooth",block:"start"});
  window.setTimeout(()=>reservas.querySelector(".day:not(:disabled)")?.focus(),450);
 });
});

/* Contadores que comienzan al entrar en pantalla */
const counters=[...document.querySelectorAll(".counter")];
function animateCounter(el){
 const target=Number(el.dataset.target||0),prefix=el.dataset.prefix||"",suffix=el.dataset.suffix||"",duration=1500,start=performance.now();
 const draw=now=>{const progress=Math.min((now-start)/duration,1),ease=1-Math.pow(1-progress,3),value=Math.round(target*ease);el.textContent=prefix+(value>=1000?value.toLocaleString("es-AR"):value)+suffix;if(progress<1)requestAnimationFrame(draw)};
 requestAnimationFrame(draw);
}
if("IntersectionObserver" in window){
 const counterObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){animateCounter(entry.target);counterObserver.unobserve(entry.target)}}),{threshold:.35});
 counters.forEach(el=>counterObserver.observe(el));
}else counters.forEach(animateCounter);


/* Consulta personalizada por WhatsApp */
const consultaForm=$("#consultaForm");
if(consultaForm){
 const consultaStatus=$("#consultaStatus");
 consultaForm.onsubmit=e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(e.target));
  const msg=`Hola Mantra! Quiero hacer una consulta personalizada:\n\nNombre: ${data.nombre.trim()}\nTeléfono: ${data.telefono.trim()}\nConsulta: ${data.mensaje.trim()}`;
  const url=`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  consultaStatus.textContent="Abrimos WhatsApp para que puedas enviar tu consulta.";
  consultaStatus.classList.remove("hide");
  e.target.reset();
  window.open(url,"_blank","noopener");
 };
}

const toM=t=>{const[a,b]=t.split(":");return a*60+ +b};
function slotsDe(d,p){const h=(p.horarios||CONFIG.horarios)[d.getDay()];if(!h)return[];const o=[];for(let m=toM(h[0]);m+CONFIG.duracion<=toM(h[1]);m+=CONFIG.duracion)o.push(p2(m/60|0)+":"+p2(m%60));return o}
const idOf=(f,t,p)=>`${f}_${t.replace(":","")}_${p}`;
const fmtF=f=>f.split("-").reverse().join("/");
const prosDe=(e,dt)=>PROS.filter(p=>(!p.esp||p.esp.includes(e))&&slotsDe(dt,p).length);
const espsDe=dt=>SERVICIOS.map(s=>s.n).filter(e=>prosDe(e,dt).length);

function cal(){
 const y=view.getFullYear(),m=view.getMonth();
 $("#mes").textContent=MES[m]+" "+y;
 let h=["L","M","M","J","V","S","D"].map(x=>`<b>${x}</b>`).join("");
 h+="<i></i>".repeat((new Date(y,m,1).getDay()+6)%7);
 for(let d=1,n=new Date(y,m+1,0).getDate();d<=n;d++){
  const dt=new Date(y,m,d),k=key(dt),ok=dt>=today&&dt<=maxD&&PROS.some(p=>slotsDe(dt,p).length);
  h+=`<button class="day${k===selD?" sel":""}${+dt===+today?" hoy":""}" data-d="${k}" ${ok?"":"disabled"}>${d}</button>`;
 }
 $("#grid").innerHTML=h;
 $("#prev").disabled=view<=new Date(today.getFullYear(),today.getMonth(),1);
 $("#next").disabled=new Date(y,m+1,1)>maxD;
}
const normalizeServiceName=value=>String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim().toLowerCase();
const treatmentGroupsFor=service=>{
 const wanted=normalizeServiceName(service);
 if(!wanted||typeof BOOKING_TREATMENTS==="undefined")return[];
 const match=Object.entries(BOOKING_TREATMENTS).find(([name])=>normalizeServiceName(name)===wanted);
 return match?match[1]:[];
};
function renderTreatmentSelect(){
 const box=$("#tratamientoBox"),select=$("#tratamientoSelect");
 if(!box||!select)return;
 const groups=treatmentGroupsFor(selE);
 box.classList.toggle("hide",!groups.length);
 if(!groups.length){select.innerHTML="<option value=\"\">Seleccioná un tratamiento</option>";selTr=null;return}
 select.innerHTML="<option value=\"\">Seleccioná un tratamiento</option>"+groups.map(group=>`<optgroup label="${group.category}">${group.items.map(item=>`<option value="${item}">${item}</option>`).join("")}</optgroup>`).join("");
 select.value=selTr||"";
}
function slots(){
 if(!selD)return;
 const[y,m,d]=selD.split("-").map(Number),dt=new Date(y,m-1,d),now=new Date(),es=espsDe(dt);
 if(selE&&!es.includes(selE)){selE=selP=selT=selTr=null}
 renderTreatmentSelect();
 const ps=selE?prosDe(selE,dt):[];
 if(selP&&!ps.some(p=>p.id===selP)){selP=selT=null}
 if(selE&&!selP&&ps.length===1)selP=ps[0].id;
 const chips=(a,k,sel)=>a.map(x=>`<button type="button" class="${x.id===sel?"on":""}" data-${k}="${x.id}">${x.n}</button>`).join("");
 $("#slotHint").classList.add("hide");$("#fechaTxt").classList.remove("hide");
 $("#fechaTxt").textContent=dt.toLocaleDateString("es-AR",{weekday:"long",day:"numeric",month:"long"});
 $("#espBox").classList.remove("hide");
 $("#esps").innerHTML=es.length?chips(es.map(n=>({id:n,n})),"e",selE):'<p class="hint" style="margin:0">No hay atención ese día.</p>';
 $("#proBox").classList.toggle("hide",!selE||PROS.length<2);
 $("#pros").innerHTML=chips(ps,"p",selP);
 const ver=!!(selE&&selP);
 $("#horBox").classList.toggle("hide",!ver);$("#legend").classList.toggle("hide",!ver);
 $("#slots").innerHTML=ver?slotsDe(dt,proDe(selP)).map(t=>{
  const e=booked[idOf(selD,t,selP)];
  if(e)return`<button class="slot" disabled><s>${t}</s><small>${e==="confirmado"?"Reservado":"Pendiente"}</small></button>`;
  const past=selD===key(now)&&new Date(`${selD}T${t}`)<=now;
  return`<button class="slot${t===selT?" sel":""}" data-t="${t}" ${past?"disabled":""}>${t}</button>`;
 }).join(""):"";
}
function refresh(){
 if(selT&&booked[idOf(selD,selT,selP)]){selT=null;$("#formBox").classList.add("hide")}
 cal();slots();
}
function limpiarSel(){
 selD=selT=selE=selP=selTr=null;$("#formBox").classList.add("hide");$("#slotHint").classList.remove("hide");
 ["#fechaTxt","#espBox","#tratamientoBox","#proBox","#horBox","#legend"].forEach(s=>$(s).classList.add("hide"));$("#slots").innerHTML="";$("#tratamientoSelect").value="";
}

/* Solo se descargan los turnos ocupados del mes que se está mirando */
function escuchar(){
 if(demo){refresh();return}
 const y=view.getFullYear(),m=view.getMonth(),mm=p2(m+1),my=++tok;
 const lo=(y===today.getFullYear()&&m===today.getMonth())?key(today):`${y}-${mm}-01`,hi=`${y}-${mm}-31`;
 if(unsub){unsub();unsub=null}
 booked={};refresh();
 fbReady.then(()=>{
  if(my!==tok)return;
  unsub=F.onSnapshot(F.query(F.collection(db,"ocupados"),F.where("fecha",">=",lo),F.where("fecha","<=",hi)),snap=>{
   booked={};snap.forEach(d=>booked[d.id]=d.data().estado);refresh();
  },()=>{$("#slotHint").textContent="No se pudo cargar la disponibilidad. Recargá la página."});
 }).catch(()=>{$("#slotHint").textContent="No se pudo conectar con Firebase. Recargá la página."});
}
async function guardar(id,rec){
 if(demo){booked[id]="pendiente";try{localStorage.setItem("vitali_demo2",JSON.stringify(booked))}catch(e){}return}
 await fbReady;
 const b=F.writeBatch(db);
 b.set(F.doc(db,"ocupados",id),{fecha:rec.fecha,hora:rec.hora,pro:rec.pro,estado:"pendiente"});
 b.set(F.doc(db,"turnos",id),{...rec,creado:F.serverTimestamp()});
 await b.commit();
}
if(demo){
 $("#demo").classList.remove("hide");
 try{booked=JSON.parse(localStorage.getItem("vitali_demo2")||"{}")}catch(e){}
}else{
 const FB="https://www.gstatic.com/firebasejs/10.12.2/";
 fbReady=Promise.all([import(FB+"firebase-app.js"),import(FB+"firebase-firestore.js")]).then(([a,f])=>{F=f;db=f.getFirestore(a.initializeApp(firebaseConfig))});
}

$("#grid").onclick=e=>{const b=e.target.closest(".day");if(!b)return;selD=b.dataset.d;selT=null;$("#formBox").classList.add("hide");$("#okBox").classList.add("hide");refresh()};
$("#esps").onclick=e=>{const b=e.target.closest("[data-e]");if(!b)return;selE=b.dataset.e;selP=null;selT=null;selTr=null;$("#formBox").classList.add("hide");slots()};
$("#tratamientoSelect").onchange=e=>{selTr=e.target.value||null;if(selT){$("#resumen").textContent="Turno de "+selE+": "+fmtF(selD)+" a las "+selT+" h"+(selTr?"\nTratamiento: "+selTr:"")+(PROS.length>1?" con "+proDe(selP).n:"")}};
$("#pros").onclick=e=>{const b=e.target.closest("[data-p]");if(!b)return;selP=b.dataset.p;selT=null;$("#formBox").classList.add("hide");slots()};
$("#slots").onclick=e=>{
 const b=e.target.closest("[data-t]");if(!b)return;selT=b.dataset.t;
 $("#okBox").classList.add("hide");$("#formBox").classList.remove("hide");$("#err").classList.add("hide");
 $("#resumen").textContent="Turno de "+selE+": "+fmtF(selD)+" a las "+selT+" h"+(selTr?"\nTratamiento: "+selTr:"")+(PROS.length>1?" con "+proDe(selP).n:"");
 slots();$("#formBox").scrollIntoView({behavior:"smooth",block:"nearest"});
};
const mover=n=>{view=new Date(view.getFullYear(),view.getMonth()+n,1);limpiarSel();$("#okBox").classList.add("hide");cal();escuchar()};
$("#prev").onclick=()=>mover(-1);$("#next").onclick=()=>mover(1);

$("#form").onsubmit=async e=>{
 e.preventDefault();
 const f=Object.fromEntries(new FormData(e.target)),btn=$("#enviar"),err=$("#err");
 if(!selD||!selT||!selP||!selE){err.textContent="Completá día, especialidad, profesional y horario antes de continuar.";err.classList.remove("hide");return}
 const id=idOf(selD,selT,selP);
 const rec={nombre:f.nombre.trim(),telefono:f.telefono.trim(),servicio:selE,tratamiento:selTr||"",comentario:(f.comentario||"").trim(),fecha:selD,hora:selT,pro:selP};
 btn.disabled=true;btn.textContent="Preparando mensaje…";err.classList.add("hide");
 const msg=`Hola Mantra! Quiero reservar un turno:\n\nNombre: ${rec.nombre}\nTeléfono: ${rec.telefono}\nEspecialidad: ${rec.servicio}\n`+(rec.tratamiento?`Tratamiento: ${rec.tratamiento}\n`:"")+(PROS.length>1?`Profesional: ${proDe(selP).n}\n`:"")+`Fecha: ${fmtF(rec.fecha)}\nHora: ${rec.hora} h\n`+(rec.comentario?`Comentarios: ${rec.comentario}\n`:"")+`\nTurno pendiente de confirmación.`;
 const url=`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
 $("#waLink").href=url;
 $("#reservaMensaje").textContent=msg;
 $("#formBox").classList.add("hide");$("#okBox").classList.remove("hide");
 $("#okBox").scrollIntoView({behavior:"smooth",block:"center"});
 e.target.reset();btn.disabled=false;btn.textContent="Reservar turno";
 booked[id]="pendiente";selT=null;refresh();
 guardar(id,rec).catch(()=>{
  const estado=$("#reservaEstado");
  if(estado)estado.textContent="Mensaje listo para enviar por WhatsApp. Nuestro equipo confirmará el turno.";
 });
};
$("#otro").onclick=()=>$("#okBox").classList.add("hide");

cal();escuchar();
