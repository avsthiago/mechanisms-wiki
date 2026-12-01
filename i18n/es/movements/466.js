M507.tr(466, {
  title: "Prensa hidráulica",
  lede: "Una pequeña bomba de mano empuja agua bajo un émbolo ancho y pesado llamado ariete. El ariete sube y aprieta una paca contra la parte superior del armazón. Un empujón suave en el mango de la bomba se convierte en un empujón enorme sobre la paca.",
  alt: "Una prensa cortada por la mitad. A la izquierda, un ariete ancho está en un cilindro grueso lleno de agua y levanta un plato que aprieta una paca bajo una viga superior pesada. A la derecha, una bomba de mano está en un depósito de agua, con un tubo que va hasta el fondo del cilindro de la prensa.",
  parts: {
    pump: { name: "Mango y émbolo de la bomba", note: "El mango mueve un émbolo delgado arriba y abajo en la bomba. Cada empujón hacia abajo envía un poco de agua a la prensa." },
    ram: { name: "Ariete y plato", note: "Un émbolo ancho y macizo con un plato encima. El agua empuja hacia arriba por debajo, y levanta la paca." },
    valve: { name: "Válvulas", note: "Dos bolitas que dejan pasar el agua en un solo sentido. Mira cómo se levantan por turnos: la de abajo cuando el émbolo sube, la del tubo cuando baja." },
    frame: { name: "Cilindros y armazón", note: "El cilindro de la prensa, las columnas y la viga superior, y el cuerpo de la bomba. Están quietos y aguantan el empuje." },
    bale: { name: "Paca", note: "Tela o algodón que se aprieta hasta quedar plano entre el plato y la viga superior." }
  },
  controls: { rd: { label: "Anchura del ariete", presets: { "24": "Pequeño", "36": "Como en el dibujo", "60": "Grande" } } },
  closed: "Cilindros",
  readouts: { gn: "Empuje logrado", nk: "Golpes", up: "Ariete subido" },
  how: [
    "Mira la bomba. Cuando el émbolo sube, la bolita de abajo se levanta y el agua sube del depósito. Cuando baja, esa bolita se cierra, la bolita del tubo se levanta y el agua es empujada por el tubo bajo el ariete.",
    "El agua no se puede comprimir más, y presiona con la misma fuerza sobre cada trozo de superficie que toca. El ariete tiene mucha más superficie que el émbolo, así que recibe un empuje mucho mayor. El ejemplo de Brown: un ariete 30 veces más ancho que el émbolo tiene 900 veces su área, y empuja 900 veces más fuerte. El precio es la distancia. El ariete solo sube un poquito en cada golpe.",
    "Prueba un ariete pequeño, luego uno grande. Mira cuánto más fuerte empuja el grande, y cuántos golpes más necesita para subir la misma distancia. Elige Cerrados para ver la prensa como es por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La prensa y la bomba están cortadas por la mitad. El agua se muestra de azul pálido, y los puntos en movimiento muestran cómo fluye. La guía de la parte superior del émbolo se ha dejado fuera. Cuando la paca está del todo apretada, se abre una llave en el tubo y deja volver el agua al depósito para que el ariete baje; Brown no muestra esa llave. Todos los tamaños son inventados, y el empuje se calcula solo a partir de las áreas, sin rozamiento en las piezas.",
  values: { "Letting down": "Bajando", " cm": " cm" },
  text: "Prensa hidráulica. El agua forzada por la bomba a través del tubo pequeño hasta el cilindro del ariete y bajo el ariete macizo, empuja el ariete hacia arriba. La cantidad de fuerza obtenida es proporcional a las áreas relativas o cuadrados de los diámetros del émbolo de la bomba y del ariete. Supongamos, por ejemplo, que el émbolo de la bomba tiene una pulgada de diámetro y el ariete treinta pulgadas, la presión ascendente recibida por el ariete sería 900 veces la presión descendente del émbolo."
});
