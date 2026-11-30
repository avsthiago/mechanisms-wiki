M507.tr(30, {
  title: "Rechteckige Zahnräder",
  lede: "Ein kleines quadratisches Zahnrad treibt ein großes quadratisches an. Das kleine dreht sich gleichmäßig, aber das große wird immer wieder schneller und langsamer. Eine Druckerpresse benutzte das, um eine quadratische Walze zu drehen, die die Lettern trug.",
  alt: "Zwei quadratische Zahnräder nebeneinander auf einer senkrechten Platte. Das kleine links steht auf einer Ecke wie eine Raute, und diese Ecke trifft auf die Mitte einer Seite des großen. Die Welle des großen Rades sitzt in einem Gleitstück mit einer Schraubenfeder dahinter.",
  parts: {
    drive: { name: "Antriebsrad", note: "Das kleine quadratische Zahnrad. Es dreht sich mit gleichmäßiger Drehzahl auf einer Welle, die an ihrem Platz bleibt. Achte darauf, wie sein roter Streifen gleichmäßig herumläuft." },
    driven: { name: "Abtriebsrad", note: "Das große quadratische Zahnrad. Das kleine Rad schiebt es herum, mal schneller, mal langsamer. Achte darauf, wie sein roter Streifen eilt und dann nachhinkt." },
    slide: { name: "Gleitstück", note: "Ein Block, der die Welle des großen Rades hält. Er gleitet seitlich zwischen zwei Schienen, damit das große Rad zurückweichen kann, wenn eine Ecke Platz braucht." },
    spring: { name: "Feder", note: "Drückt das Gleitstück zum kleinen Rad hin. Sie hält die Zähne zusammen, während sich der Block hinein und heraus bewegt." }
  },
  controls: { shape: { label: "Form", options: { square: "Quadratisch", round: "Runder" } } },
  readouts: { in: "Antrieb", out: "Abtrieb", shift: "Block bewegt" },
  how: [
    "Achte auf die beiden roten Streifen. Der Streifen auf dem kleinen blauen Zahnrad läuft gleichmäßig herum. Der Streifen auf dem großen orangen Zahnrad wird schneller und langsamer, wenn seine Seiten und Ecken vorbeikommen.",
    "Eine Ecke eines quadratischen Zahnrads liegt weiter von der Welle entfernt als die Mitte einer Seite. Die Zähne an einer Ecke bewegen sich also schneller als die Zähne an einer Seite, und der Schub auf das orange Rad ändert sich ständig. Eine Ecke braucht auch mehr Platz als eine Seite. Darum sitzt die orange Welle in einem grünen Block, der gleitet. Die Feder drückt den Block zurück, damit die Zähne immer zusammenbleiben.",
    "Stelle die Drehzahl ganz niedrig und beobachte, wie sich der grüne Block hinein und heraus bewegt. Wähle dann Runder. Die Räder wölben sich nach außen, der Block bewegt sich kaum, und die Drehzahl bleibt gleichmäßiger. Geh zurück zu Quadratisch und vergleiche."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur die beiden Zahnräder. Zwei quadratische Zahnräder können auf Wellen, die sich nie bewegen, nicht im Eingriff bleiben, deshalb wurden das Gleitstück, die Schienen und die Feder erfunden, damit sie laufen können. Die Seiten sind ein wenig nach außen gewölbt und die Ecken abgerundet, damit die Räder sanft abrollen. Die Größen, die Zähnezahlen, die roten Streifen und der Ständer sind erfunden. Die Druckerpresse ist weggelassen.",
  text: "Rechteckige Zahnräder. Diese erzeugen eine Drehbewegung des getriebenen Rades mit wechselnder Geschwindigkeit. Sie wurden an einer Druckerpresse verwendet, deren Lettern auf einer rechteckigen Walze angebracht waren."
});
