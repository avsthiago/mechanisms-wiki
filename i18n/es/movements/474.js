M507.tr(474, {
  title: "Eolípila de Herón",
  lede: "Una bola hueca gira sobre dos tubos encima de una olla de agua hirviendo. El vapor llena la bola y sale con fuerza por unos brazos doblados, y la bola gira en sentido contrario. Se hizo en el antiguo Egipto hace más de 2000 años, y a menudo se llama la primera máquina de vapor.",
  alt: "Una olla redonda con tapa, sobre cuatro patas curvas encima de un pequeño fuego. Dos tubos verticales salen de la tapa y sostienen una bola entre ellos. Cuatro brazos doblados sobresalen alrededor de la bola, y el vapor sale en bocanadas por sus extremos.",
  parts: {
    pot: { name: "Caldera", note: "Una olla cerrada con agua sobre el fuego. El vapor no tiene adónde ir salvo hacia arriba por los dos tubos." },
    ball: { name: "Bola", note: "Hueca y libre para girar sobre los extremos de los dos tubos. El vapor la llena por los dos lados." },
    arms: { name: "Brazos doblados", note: "Tubos cortos con un codo en ángulo recto en el extremo. Cada uno lanza vapor de lado, siguiendo el círculo. Fíjate en el anillo rojo de uno de ellos para contar las vueltas." },
    fire: { name: "Fuego", note: "Calienta el agua. Un fuego más grande hace vapor más rápido, así que el vapor de dentro empuja más fuerte." }
  },
  controls: { fire: { label: "Fuego", options: { low: "Bajo", high: "Alto" } } },
  speed: false,
  readouts: { w: "Bola", p: "Vapor" },
  how: [
    "El fuego hierve el agua de la olla cerrada. El vapor sube por los dos tubos y entra en la bola. Su única salida es por los brazos doblados, así que sale disparado por sus extremos en cuatro chorros.",
    "Cuando un chorro de vapor es empujado fuera de un brazo, el brazo es empujado hacia atrás, al lado contrario. Este empuje se llama reacción. Los cuatro chorros apuntan hacia el mismo lado del círculo, así que los cuatro empujones hacen girar la bola en sentido contrario. La bola gana velocidad hasta que el aire y el roce en los tubos la frenan tan fuerte como la empujan los chorros.",
    "Mírala arrancar desde el reposo mientras sube el vapor. Luego prueba un fuego bajo y uno alto, y compara con qué rapidez da vueltas el anillo rojo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El fuego bajo la olla, el número de brazos y todos los tamaños son inventados. Las cifras del vapor son solo una guía. La forma en que la bola gana velocidad está simplificada: un empuje constante de los chorros contra un freno que crece con la velocidad.",
  values: { " rpm": " rpm", " kPa": " kPa" },
  keep: ["kPa"],
  text: "Eolípila o juguete de vapor de Herón, descrito por Herón de Alejandría, 130 años a. C., y considerado hoy la primera máquina de vapor, de la cual puede considerarse que representa la forma rotativa. Del recipiente inferior, o caldera, suben dos tubos que conducen vapor al recipiente globular de arriba y forman los pivotes sobre los que dicho recipiente gira en el sentido de las flechas, por el escape de vapor a través de varios brazos doblados. Funciona con el mismo principio que el molino de Barker, 438 de esta tabla."
});
