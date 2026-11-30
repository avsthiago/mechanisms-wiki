M507.tr(102, {
  title: "Schraube und Mutter",
  lede: "Ein Bolzen hat eine Rippe, die wie eine Spiralrampe um ihn gewickelt ist. Wenn sich der Bolzen dreht und die Mutter am Drehen gehindert wird, gleitet die Mutter geradlinig am Bolzen entlang. So macht ein sich drehender Griff einen geraden Schub oder Zug.",
  alt: "Ein senkrechter Bolzen mit einem großen Sechskantkopf oben und einem dicken Spiralgewinde darunter. Eine große sechseckige Mutter sitzt nahe unten auf dem Gewinde. Ein kleiner Arm an der Mutter gleitet an einer senkrechten Stange, damit sich die Mutter nicht drehen kann. Ein roter Streifen markiert den Bolzenkopf.",
  parts: {
    bolt: { name: "Bolzen", note: "Eine Stange mit einer dicken Spiralrippe, dem Gewinde, und einem sechseckigen Kopf. Achte auf den roten Streifen unter dem Kopf, um die Umdrehungen zu zählen." },
    nut: { name: "Mutter", note: "Ein sechseckiger Block mit einer Spiralnut innen, die zum Gewinde passt. Ein kleiner Arm hindert sie am Drehen, deshalb gleitet sie am Bolzen auf und ab. Achte auf die rote Markierung am Arm." },
    guide: { name: "Führungsstangen", note: "Zwei senkrechte Stangen. Eine geht durch den Arm an der Mutter, sodass sich die Mutter nur gerade nach oben oder unten bewegen kann." }
  },
  controls: { pitch: { label: "Gewinde", options: { fine: "Fein", coarse: "Grob" } } },
  readouts: { turns: "Bolzen", dist: "Weg der Mutter" },
  how: [
    "Dreh den Bolzen, und die Mutter gleitet an ihm entlang, aber sie dreht sich nicht. Ein Arm an der Mutter gleitet an einer senkrechten Stange, deshalb kann die Mutter nur gerade nach oben oder unten gehen. Bei jeder Umdrehung des Bolzens rückt die Mutter um den Abstand von einer Gewinderippe zur nächsten weiter.",
    "Dieser Abstand heißt Steigung. Die Anzeigen zeigen sie: Der Weg der Mutter ist die Zahl der Umdrehungen mal die Steigung. Eine Schraube macht aus einer Drehung einen geraden Schub, und sie kann sehr stark drücken, weil sich die Mutter bei jeder Umdrehung nur wenig bewegt. Wenn die Mutter dem Kopf nahe kommt, dreht das Modell den Bolzen andersherum, damit die Mutter zurückkommt.",
    "Probiere Fein aus, dann Grob. Achte auf die rote Markierung am Arm und zähle die Umdrehungen des Bolzens. Welches Gewinde bewegt die Mutter bei jeder Umdrehung weiter?"
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur den Bolzen und die Mutter. Die Platte, die den Bolzenkopf hält, die zwei Stangen, der Arm an der Mutter, der Sockel, die Maße und die beiden Gewindearten sind erfunden. Die Mutter ist massiv dargestellt, ihr Innengewinde ist also nicht gezeichnet. Das Modell dreht den Bolzen zurück, wenn die Mutter einem Ende nahe kommt, damit du weiter zuschauen kannst.",
  values: { " turns": " Umdrehungen" },
  text: "Gewöhnlicher Schraubenbolzen mit Mutter; geradlinige Bewegung, aus kreisförmiger Bewegung gewonnen."
});
