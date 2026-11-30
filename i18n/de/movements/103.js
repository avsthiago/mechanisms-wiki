M507.tr(103, {
  title: "Schraube und Schlitten",
  lede: "Eine lange Schraube wird mit einem Griff gedreht. Ein Block darauf kann sich nicht drehen und wird deshalb an der Schraube entlanggeschoben. So bewegen eine Drehbank oder ein Schraubstock etwas geradlinig, langsam und genau.",
  alt: "Eine lange waagerechte Schraube läuft links durch eine senkrechte Platte, mit einem Griff außen. Ein Block mit einem Loch für die Schraube steht darunter auf einer geraden Schiene. Ein roter Streifen am Block zeigt, wo er ist.",
  parts: {
    screw: { name: "Schraube", note: "Eine lange Stange mit einem Gewinde. Achte auf den roten Streifen an ihrem Ende, um die Umdrehungen zu zählen." },
    crank: { name: "Griff", note: "Dreht die Schraube von Hand. In einer echten Maschine könnte ein Motor das tun." },
    slide: { name: "Schlitten", note: "Ein Block mit einem Gewindeloch, einer Mutter, um die Schraube. Er läuft auf einer Schiene und kann sich nicht drehen. Achte auf den roten Streifen: Er zeigt, wie weit der Schlitten gewandert ist." }
  },
  controls: { dir: { label: "Drehung", options: { fwd: "Vorwärts", back: "Rückwärts", both: "Hin und her" } } },
  readouts: { t: "Schraube gedreht", s: "Weg des Schlittens" },
  how: [
    "Dreh den Griff, und die Schraube dreht sich. Der Schlitten hat ein Gewindeloch um die Schraube, aber er sitzt auf einer Schiene und kann sich nicht mitdrehen. Das Gewinde schiebt ihn deshalb weiter, wie eine Mutter, die an einem Bolzen entlangläuft.",
    "Bei einer Umdrehung der Schraube bewegt sich der Schlitten genau um den Abstand von einem Gewindegang zum nächsten. Zwei Umdrehungen bewegen ihn doppelt so weit. Die kleinen Markierungen auf der Schiene sind je einen Abstand voneinander entfernt, du kannst sie also zählen. Dreh die Schraube andersherum, und der Schlitten kommt zurück.",
    "Probiere Vorwärts aus. Der Schlitten läuft weiter, bis er sich dem Ende der Schraube nähert, dann bleibt die Schraube stehen. Probiere jetzt Rückwärts aus, dann Hin und her. Vergleiche die Umdrehungen mit den bewegten Millimetern."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Griff, die Schiene, der Sockel, die Größe des Gewindes und die Markierungen sind erfunden. Brown zeigt nur ein Vierkantende an der Schraube für einen Griff. Die Schraube dreht sich wie gezeichnet in einem Loch in einer Platte, und ihr anderes Ende ist frei. Im Modell hört die Schraube auf, sich zu drehen, wenn der Schlitten einem Ende nahe kommt.",
  values: { " turns": " Umdrehungen" },
  text: "Geradlinige Bewegung des Schlittens, erzeugt durch die Drehung der Schraube."
});
