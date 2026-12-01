M507.tr(447, {
  title: "Transbordador volante",
  lede: "Un bote está atado con una cuerda larga a un ancla situada río arriba. Con el timón colocado en diagonal, el propio río lo empuja de una orilla a la otra. No hacen falta remos ni vela.",
  alt: "Vista desde arriba: un río que corre de izquierda a derecha entre dos orillas. A la izquierda, un ancla descansa en el fondo, con una boya encima. Una cuerda larga va de la boya a la proa de un bote en medio del río. Un timón sobresale por la popa del bote en diagonal.",
  parts: {
    anchor: { name: "Ancla y boya", note: "El ancla se agarra al fondo del río. La boya mantiene la cuerda levantada fuera del barro." },
    rope: { name: "Cuerda", note: "Ata la proa del bote a la boya. Impide que el bote se aleje flotando, así que solo puede girar en una curva." },
    boat: { name: "Bote", note: "Su lado largo mira un poco hacia la corriente. El agua que empuja ese lado lo mueve de orilla a orilla." },
    rudder: { name: "Timón", note: "Mantiene el bote en diagonal respecto a la corriente. En cada orilla se pone al otro lado. Fíjate en la punta roja." }
  },
  controls: { al: { label: "Inclinación del bote", presets: { 5: "Muy poca", 20: "Normal", 30: "Mucha" } } },
  speed: { label: "Velocidad del tiempo" },
  readouts: { ang: "Ángulo de la cuerda", vz: "Cruzando", n: "Travesías" },
  how: [
    "El río corre de izquierda a derecha. La cuerda impide que el bote se vaya a la deriva, así que solo puede girar en una curva alrededor de la boya. La proa del bote apunta río arriba, girada un poco hacia la orilla lejana.",
    "La corriente golpea el lado inclinado del bote. El agua lo empuja en parte río abajo y en parte de lado. La cuerda aguanta la parte de río abajo. La parte de lado hace girar el bote hacia el otro lado. En la orilla, el timón se pone al revés y el bote vuelve.",
    "Prueba una inclinación pequeña: el bote se va a la deriva un trecho y se queda parado en el río. Luego prueba 20 grados y 30, y mira cómo el bote cruza más deprisa."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y la descripción de Brown. El río se dibuja un poco más ancho que el de Brown para que quepa el bote inclinado, y el lecho del río, la cadena del ancla y las medidas son inventados. El timón no se calcula por separado: el bote simplemente se mantiene con la inclinación elegida, y da la vuelta despacio en cada orilla. El empuje del agua se calcula a partir de la corriente y de la velocidad propia del bote.",
  text: "Este método de pasar un bote de una orilla de un río a la otra es común en el Rin y en otros lugares, y se efectúa por la acción de la corriente sobre el timón, que lleva el bote a través de la corriente en el arco de un círculo, cuyo centro es el ancla que impide que el bote flote río abajo."
});
