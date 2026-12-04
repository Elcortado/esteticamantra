const FACIAL_CATEGORIES = [
  {
    id: "higienes",
    title: "Higienes",
    intro: "Protocolos de limpieza, hidratación y diagnóstico para recuperar la luminosidad y el equilibrio de tu piel.",
    image: "assets/img/limpiezaBasica.jpg",
    note: "*(Rutina de apoyo domiciliario, limpieza e hidratación).",
    items: [
      { n: "Higiene express skincare", d: "Limpieza facial práctica para refrescar, purificar y devolverle luminosidad a la piel.", list: "$ 138.000", cash: "$ 115.000", i: "assets/img/limpiezaBasica.jpg" },
      { n: "Higiene Deluxe", d: "Protocolo completo de higiene y cuidado para una piel más limpia, suave y luminosa.", list: "$ 216.000", cash: "$ 180.000", i: "assets/img/limpiezaProfunda.jpg" },
      { n: "Hidratación de labios con dermapen", d: "Tratamiento localizado que aporta hidratación y mejora la apariencia de los labios.", list: "$ 72.000", cash: "$ 60.000", i: "assets/img/facial.svg" },
      { n: "Peeling", d: "Renovación superficial de la piel para mejorar textura, luminosidad y aspecto general.", list: "$ 138.000", cash: "$ 115.000", i: "assets/img/limpiezaProfunda.jpg" },
      { n: "Peeling x 3 sesiones", d: "Protocolo de tres sesiones para acompañar la renovación y la calidad de la piel.", list: "$ 360.000", cash: "$ 300.000", i: "assets/img/limpiezaProfunda.jpg" },
      { n: "Perfilado de rostro", d: "Diseño y cuidado personalizado para armonizar visualmente el contorno del rostro.", list: "$ 54.000", cash: "$ 45.000", i: "assets/img/cejas.svg" },
      { n: "Diagnóstico facial con IA", d: "Evaluación facial asistida para conocer las necesidades de tu piel y orientar la rutina de cuidado.", list: "$ 102.000", cash: "$ 85.000", i: "assets/img/facial.svg" }
    ]
  },
  {
    id: "endymed",
    title: "Endymed",
    intro: "Tecnología para acompañar la firmeza, el tensado y la definición de distintas zonas del rostro y el cuerpo.",
    image: "assets/img/trabajo-05.jpeg",
    note: "*5 x 6: aboná 5 sesiones y realizá 6.",
    items: [
      { n: "Small tensado facial", d: "Tratamiento focalizado para acompañar el tensado y la firmeza del rostro.", list: "$ 90.000", cash: "$ 75.000", i: "assets/img/trabajo-05.jpeg" },
      { n: "Small tensado facial + cuello", d: "Protocolo para rostro y cuello que ayuda a mejorar la firmeza y la definición.", list: "$ 108.000", cash: "$ 90.000", i: "assets/img/trabajo-05.jpeg" },
      { n: "Small tensado facial + cuello y escote", d: "Tratamiento extendido para rostro, cuello y escote, adaptado a las necesidades de cada piel.", list: "$ 120.000", cash: "$ 100.000", i: "assets/img/trabajo-05.jpeg" },
      { n: "Small tensado facial + FSR", d: "Combinación de tensado facial y FSR para acompañar firmeza y calidad de piel.", list: "$ 114.000", cash: "$ 95.000", i: "assets/img/trabajo-06.jpeg" },
      { n: "Ifine lifting de párpados / FSR", d: "Protocolo focalizado para la zona de párpados, con acompañamiento de tecnología FSR.", list: "$ 108.000", cash: "$ 90.000", i: "assets/img/trabajo-06.jpeg" },
      { n: "Ifine contorno de boca", d: "Tratamiento localizado para acompañar la firmeza y el aspecto del contorno de la boca.", list: "$ 66.000", cash: "$ 55.000", i: "assets/img/facial.svg" },
      { n: "Shaper (zona corporal)", d: "Aplicación corporal focalizada para acompañar el modelado y la firmeza de la piel.", list: "$ 78.000", cash: "$ 65.000", i: "assets/img/trabajo-04.jpeg" },
      { n: "Minishaper (papada)", d: "Tratamiento focalizado para acompañar la definición de la zona de la papada.", list: "$ 66.000", cash: "$ 55.000", i: "assets/img/trabajo-04.jpeg" },
      { n: "Small + Ifine", d: "Protocolo para mejillas, frente, contorno de ojos y boca.", list: "$ 216.000", cash: "$ 180.000", i: "assets/img/facial.svg" }
    ]
  },
  {
    id: "programa-anti-age",
    title: "Programa Anti-Age",
    intro: "Un programa por etapas que combina higiene, medicina estética y tecnología para acompañar el rejuvenecimiento facial.",
    image: "assets/img/dra-veronica-sasso.jpg",
    items: [
      { n: "1er etapa", d: "1 Higiene Deluxe + 2 puntos de Botox + 1 sesión de Endymed tensado facial.", list: "$ 318.000", cash: "$ 265.000", i: "assets/img/dra-veronica-sasso.jpg" },
      { n: "2da etapa", d: "1 Higiene Deluxe + 4 sesiones de Endymed tensado facial.", list: "$ 462.000", cash: "$ 385.000", i: "assets/img/trabajo-05.jpeg" }
    ]
  },
  {
    id: "medicina-estetica",
    title: "Medicina estética",
    intro: "Tratamientos complementarios para acompañar la calidad de piel y la armonía facial con indicación profesional.",
    image: "assets/img/dra-veronica-sasso.jpg",
    items: [
      { n: "Plasma rico en plaquetas", d: "Procedimiento de bioestimulación que acompaña la regeneración y la calidad de la piel.", list: "$ 144.000", cash: "$ 120.000", i: "assets/img/dra-veronica-sasso.jpg" },
      { n: "Punto Botox", d: "Aplicación localizada de toxina botulínica para suavizar una zona puntual de expresión.", list: "$ 42.000", cash: "$ 35.000", i: "assets/img/facial.svg" }
    ]
  },
  {
    id: "hifu-7d",
    title: "HIFU 7D",
    intro: "Tecnología focalizada para acompañar la firmeza y el tensado de la piel.",
    image: "assets/img/trabajo-06.jpeg",
    items: [
      { n: "HIFU 7D", d: "Tratamiento con ultrasonido focalizado que ayuda a mejorar la firmeza y a redefinir el contorno de la piel.", list: "$ 180.000", cash: "$ 150.000", i: "assets/img/trabajo-06.jpeg" }
    ]
  }
];
