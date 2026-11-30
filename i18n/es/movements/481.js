M507.tr(481, {
  title: "Contador de gas húmedo",
  lede: "Este contador mide cuánto gas entra en una casa. Dentro de una caja llena de agua hasta la mitad, un tambor con cuatro cámaras curvas gira mientras el gas llena las cámaras una tras otra. Cada vuelta deja pasar la misma cantidad de gas, así que contar las vueltas mide el gas.",
  alt: "Una caja redonda vista de frente, con la parte delantera cortada. Tiene agua hasta un poco por encima de la mitad. Dentro, un tambor está dividido en cuatro cámaras por paredes curvas que salen del centro en espiral. Un tubo entra por el centro y se curva hacia arriba, con la boca justo encima del agua.",
  parts: {
    drum: { name: "Tambor", note: "Cuatro cámaras con paredes curvas. Cada cámara tiene una puerta cerca del centro y una ranura en el borde exterior. Fíjate en la marca roja para contar las vueltas." },
    case: { name: "Caja", note: "Una caja cerrada, llena de agua hasta un poco por encima de la mitad. El gas medido sale por arriba." },
    pipe: { name: "Tubo de entrada", note: "Lleva el gas al interior por el eje hueco del tambor y luego se curva hacia arriba, con la boca por encima del agua." }
  },
  readouts: { n: "Vueltas del tambor", v: "Gas" },
  speed: { label: "Flujo de gas", unit: " vueltas/min" },
  closed: "Caja",
  how: [
    "El gas sale del tubo del centro, justo encima del agua. La puerta de una cámara está abierta hacia él, y el gas llena esa cámara. El gris más oscuro muestra el gas nuevo. La ranura exterior de la cámara sigue bajo el agua, así que el gas no puede escapar.",
    "El gas es ligero y el agua es pesada. El gas atrapado en un lado del tambor hace flotar ese lado hacia arriba, y el tambor gira. Al girar, la puerta de esa cámara se hunde en el agua y se cierra. La ranura sube fuera del agua y el gas sale, mostrado más claro. Después la cámara se hunde y se llena de agua otra vez.",
    "Cada cámara guarda una cantidad conocida de gas, así que cada vuelta del tambor es una cantidad conocida. Un contador en el eje suma las vueltas. Cambia el flujo de gas: el tambor gira más rápido, pero cada vuelta sigue midiendo la misma cantidad. Elige Cerrada para ver el contador como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El frente de la caja y del tambor está cortado. La forma de las paredes, las ranuras, la salida de arriba, las patas y la cantidad de gas por vuelta son inventadas. El contador se ha dejado fuera; los números en pantalla hacen su trabajo. En un contador real, el agua dentro de una cámara que se está llenando queda un poco más baja que fuera.",
  values: {},
  text: "Contador de gas húmedo. La caja fija, A, está llena de agua hasta por encima del centro. El tambor giratorio interior está dividido en cuatro compartimentos, B, B, con entradas alrededor del tubo central, a, que introduce el gas por uno de los muñones huecos del tambor. Este tubo está vuelto hacia arriba para admitir el gas por encima del agua, como indica la flecha cercana al centro de la figura. Al entrar el gas en los compartimentos, B, B, uno tras otro, hace girar el tambor en el sentido de la flecha mostrada cerca de su periferia, desplazando el agua de ellos. Al pasar por arriba, las cámaras se llenan de agua otra vez. Siendo conocido el volumen de los compartimentos y registrándose mediante un mecanismo de esfera el número de revoluciones del tambor, queda registrada la cantidad de gas que pasa por el contador."
});
