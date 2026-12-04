// Configuración de la web y del panel: horarios, servicios, profesionales, WhatsApp y Firebase.
const CONFIG = {
  whatsapp: "543625181576", // código de país + número, sin + ni espacios
  duracion: 60, // minutos por turno
  diasAdelante: 60, // cuántos días a futuro se puede reservar
  profesionales: [
    // una agenda por profesional o cabina; dejá una sola para ocultar el selector
    { id: "ana", n: "Ana" },
    { id: "lucia", n: "Lucía" }, // opcional, horarios propios: {id:"lucia",n:"Lucía",horarios:{1:["14:00","19:00"]}}
  ],
  horarios: {
    1: ["09:00", "19:00"],
    2: ["09:00", "19:00"],
    3: ["09:00", "19:00"],
    4: ["09:00", "19:00"],
    5: ["09:00", "19:00"],
    6: ["09:00", "13:00"],
  }, // 0 = domingo (cerrado)
  servicios: [
    {
      n: "Depilación láser",
      slug: "depilacion-laser",
      desc: "Tecnología y cuidado profesional para lograr una piel suave y resultados duraderos.",
      image: "assets/img/depilacionPiernaEntera.jpg",
      link: "depilacion.html",
      linkLabel: "Ver zonas",
      items: ["Evaluación personalizada", "Tratamiento por zonas", "Seguimiento profesional"],
      p: "Consultar",
    },
    {
      n: "Medicina Estética",
      slug: "medicina-estetica",
      desc: "Tratamientos personalizados para cuidar, mejorar y realzar tu belleza de manera integral.",
      image: "assets/img/limpiezaProfunda.jpg",
      link: "medicina-estetica.html",
      linkLabel: "Ver tratamientos",
      items: ["Evaluación estética", "Protocolos personalizados", "Acompañamiento profesional"],
      p: "Consultar",
    },
    {
      n: "Tratamientos corporales",
      slug: "tratamientos-corporales",
      desc: "Experiencias pensadas para modelar, tonificar y devolverle bienestar a tu cuerpo.",
      image: "assets/img/manosPies.jpg",
      link: "tratamientos-corporales.html",
      linkLabel: "Ver tratamientos",
      items: ["Protocolos corporales", "Masajes y bienestar", "Planes personalizados"],
      p: "Consultar",
    },
    {
      n: "Tratamientos faciales",
      slug: "tratamientos-faciales",
      desc: "Limpieza, hidratación y cuidado personalizado para devolverle luminosidad y equilibrio a tu piel.",
      image: "assets/img/limpiezaBasica.jpg",
      link: "tratamientos-faciales.html",
      linkLabel: "Ver tratamientos",
      items: ["Limpieza facial profunda", "Hidratación y peeling", "Radiofrecuencia facial"],
      p: "Consultar",
    },
  ],
};

// Configuración de Firebase compartida por la web (app.js) y el panel (admin.js).
// Pegá acá el firebaseConfig que te da la consola de Firebase.
const firebaseConfig = {
  apiKey: "AIzaSyDF-3x0QxjwpkP5xbXL7n8n91IGOQ3pK7w",
  authDomain: "usuarioprueba-68bd9.firebaseapp.com",
  projectId: "usuarioprueba-68bd9",
  storageBucket: "usuarioprueba-68bd9.firebasestorage.app",
  messagingSenderId: "977813418974",
  appId: "1:977813418974:web:859b1c49dc4d1142bc234f"
};
