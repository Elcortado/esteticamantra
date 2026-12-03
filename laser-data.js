const LASER_ZONES = {
  superior: {
    title: "Zona corporal superior",
    intro: "Tratamientos para las zonas superiores del cuerpo, con opciones pensadas para acompañar tus objetivos y tu comodidad.",
    image: "assets/img/manosPies.jpg",
    items: [
      { n: "Abdomen", d: "Sesión focalizada para mantener la piel del abdomen suave y prolija.", list: "$ 48.000", cash: "$ 40.000", i: "assets/img/depilacionPiernaEntera.jpg" },
      { n: "Axilas", d: "Tratamiento práctico para una zona sensible, con atención cuidadosa y personalizada.", list: "$ 33.600", cash: "$ 28.000", i: "assets/img/deílaciónAxilas.jpg" },
      { n: "Brazos", d: "Sesión completa para brazos, buscando una piel suave y uniforme.", list: "$ 78.000", cash: "$ 65.000", i: "assets/img/deílacionmediaPierna.jpg" },
      { n: "½ brazo", d: "Tratamiento para la mitad del brazo, ideal para elegir una zona puntual.", list: "$ 42.000", cash: "$ 35.000", i: "assets/img/deílacionmediaPierna.jpg" },
      { n: "Espalda", d: "Cobertura amplia para cuidar la espalda y acompañar una rutina de depilación sostenida.", list: "$ 90.000", cash: "$ 75.000", i: "assets/img/manosPies.jpg" },
      { n: "½ espalda", d: "Sesión focalizada para media espalda, adaptada a la zona que quieras trabajar.", list: "$ 48.000", cash: "$ 40.000", i: "assets/img/manosPies.jpg" },
      { n: "Hombros", d: "Tratamiento específico para hombros con una atención delicada y precisa.", list: "$ 33.600", cash: "$ 28.000", i: "assets/img/manosPies.jpg" },
      { n: "Línea alba", d: "Sesión para la línea central del abdomen, con protocolo cuidado y personalizado.", list: "$ 30.000", cash: "$ 25.000", i: "assets/img/depilacionMenton.jpg" },
      { n: "Manos", d: "Tratamiento para el dorso de las manos y los dedos, cuidando cada detalle.", list: "$ 30.000", cash: "$ 25.000", i: "assets/img/manos.svg" },
      { n: "Pecho", d: "Sesión para el área del pecho, con cobertura y frecuencia adaptadas a vos.", list: "$ 57.600", cash: "$ 48.000", i: "assets/img/trabajo-03.jpg" },
      { n: "Pezones", d: "Tratamiento localizado para una zona sensible, realizado con cuidado profesional.", list: "$ 30.000", cash: "$ 25.000", i: "assets/img/trabajo-03.jpg" }
    ]
  },
  inferior: {
    title: "Zona corporal inferior",
    intro: "Elegí la zona inferior que querés tratar y consultá por el plan que mejor se adapte a tu piel y a tus tiempos.",
    image: "assets/img/depilacionPiernaEntera.jpg",
    items: [
      { n: "Cavado*", d: "Sesión para la zona de cavado, con un protocolo cómodo y personalizado.", list: "$ 62.400", cash: "$ 52.000", i: "assets/img/depilacionPiernaEntera.jpg" },
      { n: "Tira de cola", d: "Tratamiento localizado para una zona puntual, con atención y cuidado profesional.", list: "$ 27.600", cash: "$ 23.000", i: "assets/img/depilacionPiernaEntera.jpg" },
      { n: "Glúteos", d: "Sesión completa para glúteos, pensada para acompañar una piel suave y uniforme.", list: "$ 72.000", cash: "$ 60.000", i: "assets/img/manosPies.jpg" },
      { n: "Piernas", d: "Tratamiento completo para piernas, ideal para una rutina de depilación sostenida.", list: "$ 120.000", cash: "$ 100.000", i: "assets/img/depilacionPiernaEntera.jpg" },
      { n: "½ piernas", d: "Sesión desde el tobillo hasta la rodilla, para trabajar media pierna.", list: "$ 66.000", cash: "$ 55.000", i: "assets/img/deílacionmediaPierna.jpg" },
      { n: "Rodillas", d: "Tratamiento localizado para rodillas, ideal para complementar otras zonas.", list: "$ 27.600", cash: "$ 23.000", i: "assets/img/deílacionmediaPierna.jpg" },
      { n: "Pies", d: "Sesión para empeine y dedos, con atención en los detalles de la zona.", list: "$ 27.600", cash: "$ 23.000", i: "assets/img/pedicuraPie.png" }
    ]
  },
  facial: {
    title: "Zona facial",
    intro: "Tratamientos delicados para armonizar el rostro y cuidar cada zona con una atención personalizada.",
    image: "assets/img/depilacionMenton.jpg",
    items: [
      { n: "Bozo", d: "Sesión localizada para el labio superior, rápida y cuidadosa.", list: "$ 26.400", cash: "$ 22.000", i: "assets/img/depilacionLabiosuperior.jpg" },
      { n: "Entrecejo", d: "Tratamiento para definir el centro de la mirada y armonizar tus facciones.", list: "$ 27.600", cash: "$ 23.000", i: "assets/img/depilacionCejas.jpg" },
      { n: "Mentón", d: "Sesión puntual para mantener la zona del mentón suave y prolija.", list: "$ 26.400", cash: "$ 22.000", i: "assets/img/depilacionMenton.jpg" },
      { n: "Nuca", d: "Tratamiento localizado para la nuca, con protocolo adaptado a la zona.", list: "$ 26.400", cash: "$ 22.000", i: "assets/img/trabajo-01.jpg" },
      { n: "Orejas", d: "Sesión precisa para tratar el vello de las orejas con cuidado profesional.", list: "$ 27.600", cash: "$ 23.000", i: "assets/img/depilacionMenton.jpg" },
      { n: "Patillas", d: "Tratamiento para definir y suavizar el contorno lateral del rostro.", list: "$ 26.400", cash: "$ 22.000", i: "assets/img/depilacionCejas.jpg" },
      { n: "Pómulos", d: "Sesión facial localizada para acompañar la armonía y suavidad del rostro.", list: "$ 26.400", cash: "$ 22.000", i: "assets/img/depilacionMenton.jpg" },
      { n: "Cuello", d: "Tratamiento para la zona del cuello, con atención delicada y personalizada.", list: "$ 26.400", cash: "$ 22.000", i: "assets/img/depilacionMenton.jpg" },
      { n: "Rostro", d: "Sesión completa para distintas zonas del rostro, adaptada a tus necesidades.", list: "$ 96.000", cash: "$ 80.000", i: "assets/img/depilacionCejas.jpg" }
    ]
  }
};
