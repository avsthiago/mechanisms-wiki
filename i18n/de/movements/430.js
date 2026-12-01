M507.tr(430, {
  title: "Oberschlächtiges Wasserrad",
  lede: "Wasser fällt oben am Rad in Eimer. Die vollen Eimer auf einer Seite sind schwer und ziehen das Rad herum. Es treibt Maschinen wie eine Mühle an, ganz ohne Motor.",
  alt: "Ein Wasserrad in einer Steingrube. Wasser aus einer Holzrinne gießt oben in die Eimer. Volle Eimer auf der rechten Seite gehen nach unten und leeren sich unten.",
  parts: {
    bucket: { name: "Eimer", note: "Bretter, die rundum am Rand Taschen bilden. Sie fangen oben das Wasser auf und tragen es nach unten." },
    frame: { name: "Kranz, Speichen und Welle", note: "Die beiden Seitenringe und die Speichen halten die Eimer. Die Welle trägt die Drehung zu einer Maschine." },
    mark: { name: "Rote Markierung", note: "Achte auf sie, um einem Eimer auf seinem Weg rundherum zu folgen." }
  },
  controls: { flow: { label: "Wassermenge", options: { low: "Wenig", high: "Viel" } } },
  readouts: { rpm: "Rad", full: "Volle Eimer" },
  how: [
    "Wasser läuft durch eine Holzrinne und gießt oben am Rad in die Eimer. Die Eimer rechts sind voll, also sind sie schwer. Die Eimer links sind leer, also sind sie leicht.",
    "Die schwere Seite sinkt und zieht das Rad herum. Unten kippt jeder Eimer sein Wasser aus und steigt leer wieder auf. Das Rad dreht sich, weil eine Seite immer schwerer ist als die andere.",
    "Probiere wenig Wasser aus, dann viel. Achte darauf, wie voll die Eimer werden und wie schnell sich das Rad dreht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die nur das Rad und die Grube zeigt. Die Holzrinne, die Steinmauern, die Rückwand für die Welle und das Wasser sind erfunden. Das Wasser ist als Tropfen und Klumpen gezeichnet, und die Drehzahlen des Rads sind so gewählt, dass es gut aussieht, nicht aus dem echten Durchfluss berechnet.",
  text: "Oberschlächtiges Wasserrad."
});
