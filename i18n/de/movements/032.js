M507.tr(32, {
  title: "Reibräder",
  lede: "Zwei glatte Räder ohne Zähne drücken Rand an Rand aufeinander. Wenn sich das eine dreht, reibt es das andere mit. Sie laufen leise und ruhig, aber nur, wenn sie gut greifen.",
  alt: "Ein kleines Rad links und ein größeres Rad rechts, die sich an ihren Rändern berühren. Jedes dreht sich auf einer kurzen Welle, die aus einer aufrechten Platte ragt. Das kleine Rad, das das andere antreibt, hat ein dunkles Gummiband um den Rand. Ein roter Streifen markiert jedes Rad.",
  parts: {
    drive: { name: "Antriebsrad", note: "Es dreht sich mit gleichmäßiger Geschwindigkeit. Sein Rand ist mit einem dunklen Gummiband belegt, das am anderen Rad greift. Achte auf seinen roten Streifen." },
    driven: { name: "Abtriebsrad", note: "Ein glattes Rad ohne Zähne. Nur der Halt an den Rändern dreht es. Achte auf seinen roten Streifen." }
  },
  controls: { rim: { label: "Ränder", options: { rubber: "Mit Gummi belegt", bare: "Blank und glatt" } } },
  readouts: { in: "Antrieb", out: "Abtrieb" },
  how: [
    "Das kleine Rad wird mit gleichmäßiger Geschwindigkeit gedreht. Dort, wo sich die Ränder berühren, reibt es das große Rad und zieht es mit. Die beiden Räder drehen sich in entgegengesetzte Richtungen. Ein Minuszeichen in der Anzeige bedeutet die andere Richtung.",
    "Wenn die Ränder greifen, bewegen sie sich mit gleicher Geschwindigkeit an der Berührungsstelle vorbei. Das große Rad hat einen längeren Rand, also dreht es sich langsamer. Beide roten Streifen beginnen an der Berührungsstelle. Nach einigen Umdrehungen treffen sie sich dort wieder, beide gleichzeitig.",
    "Das Abtriebsrad hat Arbeit zu leisten, also drückt es dagegen. Glatte Metallränder können nicht fest genug greifen, deshalb rutschen sie. Darum ist ein Rand mit Gummi oder Leder belegt. Probiere Mit Gummi belegt aus, dann Blank und glatt, und achte darauf, dass sich die roten Streifen nicht mehr treffen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur die beiden Räder. Die Platte, die die Wellen hält, und die Größen sind erfunden. Auch wie stark die blanken Räder rutschen, ist erfunden; ein echtes Paar rutscht mehr oder weniger, je nachdem, wie fest die Räder aneinandergedrückt werden und wie viel Arbeit das Abtriebsrad leistet.",
  values: {},
  text: "Reibräder. Die Oberflächen dieser Räder sind rau gemacht, damit sie möglichst gut greifen; eines wird manchmal mit Leder belegt oder, besser, mit vulkanisiertem Kautschuk."
});
