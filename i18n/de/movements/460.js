M507.tr(460, {
  title: "Fairbairns Schöpfkelle",
  lede: "Eine lange hohle Kelle ist am niedrigen Ufer angelenkt, an ihrem fernen Ende sitzt ein tiefer Eimer in einer Wassergrube. Ein Schwingbalken am hohen Ufer hebt sie mit einer Stange. Das Wasser läuft an der Kelle zurück und fließt am Gelenk in eine Rinne, die etwas höher liegt als die Grube.",
  alt: "Eine Wassergrube zwischen zwei Ufern. Am hohen Ufer rechts schwingt ein Balken auf einem Pfosten, unter seinem linken Ende eine Reihe von Kerben. Eine Stange hängt von einer Kerbe zur Seite einer langen Kelle. Die Kelle ist am niedrigen Ufer links angelenkt, und ihr tiefes V-förmiges Ende taucht in die Grube.",
  parts: {
    beam: { name: "Balken", note: "Er schwingt auf seinem Pfosten auf und ab, von einer Maschine angetrieben. Unter seinem linken Ende ist eine Reihe von Kerben für die Stange." },
    rod: { name: "Stange", note: "Sie verbindet den Balken mit der Kelle. Ihr oberes Ende sitzt in einer der Kerben des Balkens." },
    scoop: { name: "Kelle", note: "Eine lange hohle Rinne, am niedrigen Ufer angelenkt. Ihr fernes Ende ist ein tiefer Eimer, der sich in der Grube füllt. Achte auf die rote Markierung am Eimer." }
  },
  controls: { notch: { label: "Stange in Kerbe", options: { "1": "Nah", "2": "Mitte", "3": "Fern" } } },
  readouts: { fill: "Kelle", out: "Ausgegossen" },
  how: [
    "Der Balken schwingt auf und ab. Ist sein linkes Ende unten, sitzt der Eimer am Ende der Kelle tief in der Grube und füllt sich.",
    "Steigt der Balken, hebt die Stange die Kelle um ihr Gelenk. Sobald die Kelle zum Gelenk hin abfällt, läuft das Wasser an ihr zurück und fließt links in die Rinne. Diese Rinne liegt höher als die Grube.",
    "Probiere die Stange in der nahen Kerbe aus, dann in der fernen. Nahe am Pfosten bewegt der Balken die Stange nur wenig, die Kelle kippt also kaum und gießt ein Rinnsal. Die ferne Kerbe hebt sie hoch und gießt viel mehr."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Größen, der Ausschlag des Balkens, die Rinne und die Stützen sind erfunden. Brown zeigt den Balken einer Maschine, hier wippt ihn ein gleichmäßiger Takt. Die Kelle ist vorn offen, damit man das Wasser darin sieht.",
  values: { " L": " L" },
  text: "Fairbairns Schöpfkelle zum Heben von Wasser über kurze Strecken. Die Kelle ist durch eine Pleuelstange mit dem Ende eines Hebels oder des Balanciers einer einfachwirkenden Maschine verbunden. Die Förderhöhe kann geändert werden, indem man das Ende der Stange in die in der Abbildung gezeigten Kerben setzt."
});
