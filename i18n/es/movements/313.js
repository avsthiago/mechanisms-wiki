M507.tr(313, {
  title: "Escape de cronómetro con retén de resorte",
  lede: "Este es el escape de un cronómetro de barco, un reloj muy exacto que se usaba para hallar la posición de un barco en el mar. Un tope pequeño en una palanca elástica sujeta la rueda de escape. El volante la libera un instante, recibe un empujón y luego oscila por su cuenta.",
  alt: "Una rueda con dientes de sierra. Encima de ella, a la derecha, hay un rodillo redondo con un bloque pequeño que sobresale, en el eje de un volante que oscila. Una palanca larga y fina está de pie a la derecha de la rueda, fija en un bloque en su pie. Un tope pequeño en la palanca atrapa un diente. Una segunda tira, más delgada, está a lo largo de la palanca, pasa bajo un gancho en su extremo de arriba y llega casi hasta el eje del volante.",
  parts: {
    wheel: { name: "Rueda de escape", note: "El resorte motor, que no se ve, intenta hacerla girar en el sentido de las agujas del reloj. Mira el punto rojo para ver cómo avanza un diente cada vez." },
    detent: { name: "Palanca y tope", note: "Una palanca elástica fija por su pie. El tope pequeño de su costado bloquea un diente de la rueda. Un gancho en su extremo de arriba pasa por encima del resorte delgado." },
    thin: { name: "Resorte de paso", note: "Una tira débil fija en la palanca. Su extremo sobresale más allá del gancho. Si lo empujas hacia la palanca, se lleva la palanca con él. Si lo empujas hacia el otro lado, se dobla solo." },
    balance: { name: "Volante de balancín", note: "Una rueda que oscila hacia un lado y luego hacia el otro. En su eje hay un rodillo grande con un bloque que la rueda empuja, y un pequeño perno que golpea el resorte de paso." },
    spring: { name: "Resorte del volante", note: "Una tira enrollada, fija al armazón en su extremo de fuera y al volante en su extremo de dentro. Siempre tira del volante de vuelta al centro." }
  },
  controls: { spring: { label: "Resorte del volante", options: { s: "Blando", m: "Medio", h: "Rígido" } } },
  readouts: { beat: "Pulsos", swing: "Oscilación" },
  how: [
    "La rueda de escape siempre intenta girar. Un diente descansa en el tope pequeño de la palanca, así que la rueda no puede moverse. Durante casi toda su oscilación el volante no toca nada.",
    "Cuando el volante oscila en sentido contrario a las agujas del reloj, el perno pequeño cerca de su eje atrapa el extremo del resorte de paso y lo presiona contra el gancho. La palanca tiene que moverse también, y el tope suelta su diente. La rueda salta hacia delante. Otro diente, que esperaba junto al rodillo grande, choca con el bloque del rodillo y da un empujón al volante. La palanca vuelve de golpe a tiempo para atrapar el siguiente diente.",
    "En la oscilación de vuelta, el perno solo dobla el resorte de paso apartándolo de la palanca y pasa de largo. No se suelta nada, así que la rueda avanza un diente cada dos pulsos. El resorte del volante marca el ritmo. Prueba Blando, luego Rígido, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El volante con su resorte enrollado, la placa de atrás, el número de dientes y las medidas son inventados. La palanca aquí es recta y en el dibujo está arqueada, y el resorte de paso apunta directo al eje del volante. Los dos resortes se muestran como tiras rígidas con bisagras, la palanca en su pie y el resorte de paso en el gancho, en vez de doblarse a lo largo. El resorte motor no está y su empuje sobre la rueda se toma como constante. Las piezas chocan y se deslizan unas sobre otras sin roce, y solo el volante y la rueda se frenan un poco.",
  values: { " a min": " por min" },
  text: "Escape de cronómetro, en la forma que se construye hoy comúnmente. Cuando el volante gira en la dirección de la flecha, el diente, V, de la varilla presiona el resorte de paso contra la palanca, apartando la palanca y quitando el retén del diente de la rueda de escape. Cuando el volante vuelve, el diente, V, aparta el resorte de paso y pasa sin mover la palanca, que entonces descansa contra el tope, E. P es la única paleta sobre la que se da el impulso."
});
