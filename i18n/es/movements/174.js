M507.tr(174, {
  title: "Sargento de banco",
  lede: "Dos mordazas curvas giran sobre tornillos fijos a un banco. Cuando se empuja una tabla entre ellas, las mordazas giran y se cierran sobre sus lados. Cuanto más fuerte se empuja la tabla, más apretada queda.",
  alt: "Una placa plana con dos mordazas curvas, una encima de la otra, cada una girando sobre un tornillo. Sus extremos izquierdos se cruzan como las puntas de unas tenazas. Cada mordaza tiene un lóbulo redondo a la derecha. Una tabla larga entra desde la derecha, entre los lóbulos, y termina donde las mordazas la aprietan.",
  parts: {
    board: { name: "Tabla", note: "La tabla se empuja hacia dentro desde la derecha. Es lo único que mueves. Hace girar las mordazas al entrar." },
    jaw: { name: "Mordazas", note: "Dos brazos curvos, cada uno girando sobre su propio tornillo. La tabla abre el lóbulo redondo de la derecha. El extremo izquierdo se cierra entonces sobre la tabla." },
    screw: { name: "Tornillos", note: "Sujetan cada mordaza a la placa y la dejan girar. No se mueven." },
    mark: { name: "Franja roja", note: "Una franja en la tabla. Fíjate en ella para ver hasta dónde ha entrado la tabla." }
  },
  controls: { t: { label: "Grosor de la tabla", presets: { 50: "Delgada", 70: "Media", 80: "Gruesa" } } },
  readouts: { x: "Tabla dentro", a: "Ángulo de la mordaza" },
  how: [
    "Empuja la tabla desde la derecha. Su extremo encuentra el lóbulo redondo de cada mordaza y separa los lóbulos. Cada mordaza gira sobre su tornillo, así que su extremo izquierdo se cierra hacia la tabla.",
    "Las mordazas giran solo mientras el extremo de la tabla pasa sobre los lóbulos. Después la tabla se desliza bajo ellos. Pronto la tabla llega a los extremos curvos izquierdos de las mordazas y no puede ir más lejos. Ahora queda sujeta, y empujar más fuerte la sujeta más apretada. Saca la tabla y las mordazas vuelven.",
    "Prueba Delgada, luego Gruesa. Mira el ángulo de la mordaza y cuánto entra la tabla antes de quedar sujeta."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra las dos mordazas, los dos tornillos y la tabla. La forma exacta de las mordazas, la placa trasera, la base, los topes que mantienen las mordazas abiertas y la opción de grosor de la tabla son inventados. Las mordazas están una delante de la otra donde se cruzan sus puntas, así que no se tocan. Un sargento real necesitaría un resorte suave para abrir otra vez las mordazas, y el roce se deja fuera.",
  values: {},
  text: "Sargento de banco de carpintero. Al empujar el sargento entre las mordazas, estas giran sobre los tornillos y aprietan los lados"
});
