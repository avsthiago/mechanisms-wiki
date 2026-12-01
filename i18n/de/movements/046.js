M507.tr(46, {
  title: "Schnecke und Federhaus",
  lede: "Eine aufgerollte Feder treibt diese Uhr an. Eine Feder zieht stark, wenn sie fest aufgezogen ist, und schwach, wenn sie fast abgelaufen ist. Der Kegel, Schnecke genannt, gleicht das aus, damit die Uhr von Anfang bis Ende dieselbe Drehkraft bekommt.",
  alt: "Links steht eine runde Dose mit einer aufgerollten Feder darin. Eine Kette ist um sie gewickelt und läuft hinüber zu einem gestuften Kegel rechts, dünnes Ende oben. Zwei Balken auf dem Sockel zeigen den Zug der Feder und die Drehkraft am Kegel.",
  parts: {
    barrel: { name: "Federhaus", note: "Eine runde Dose mit der Feder darin. Die Feder dreht die Dose, und die Dose zieht an der Kette." },
    fusee: { name: "Schnecke", note: "Ein Kegel mit einer spiralförmigen Stufe, in der die Kette liegt. Seine Welle dreht die Räder der Uhr." },
    spring: { name: "Feder", note: "Ein langer Stahlstreifen, in der Dose aufgerollt. Sein inneres Ende ist am dunklen Pfosten eingehakt, der stillsteht. Achte darauf, wie sich die Windungen beim Aufziehen eng packen und beim Ablaufen wieder öffnen." },
    bars: { name: "Kraftbalken", note: "Zwei Balken, die mit der Kraft wachsen und schrumpfen. Der linke Balken zeigt, wie stark die Feder an der Kette zieht. Der rechte Balken ist die Drehkraft an der Welle der Schnecke." },
    chain: { name: "Kette", note: "Verbindet die Dose mit der Schnecke. Während die Uhr läuft, kommt sie von der Schnecke herunter und wickelt sich auf die Dose. Achte auf das rote Glied." }
  },
  controls: { body: { label: "Kette wickelt sich auf", options: { fusee: "Schnecke", drum: "Glatte Trommel" } } },
  readouts: { pull: "Federzug", lever: "Hebelarm" },
  closed: "Federhaus",
  how: [
    "Zuerst wird die Uhr aufgezogen. Die Schnecke wird schnell gedreht und zieht die Kette vom Federhaus ab und auf ihre spiralförmige Stufe. Das dreht die Dose und rollt die Feder fest auf. Dann zieht die Feder die Kette zurück, und die Schnecke dreht sich langsam in die andere Richtung. So läuft die Uhr.",
    "Eine feste Feder zieht stark, deshalb ist der linke Balken lang. Aber dann verlässt die Kette die Schnecke am dünnen oberen Ende, nahe an der Welle. Das ist ein kurzer Hebel, also dreht der starke Zug die Welle nur sanft. Wenn die Feder abläuft, lässt ihr Zug nach, und die Kette wandert zum breiten Teil hinunter, der ein längerer Hebel ist. Zug mal Hebel bleibt gleich, deshalb bewegt sich der rechte Balken nicht.",
    "Probiere Glatte Trommel aus. Jetzt ändert sich der Hebel nie, also lässt die Drehkraft mit der Feder nach, und der rechte Balken schrumpft. Eine so gebaute Uhr würde nicht gleichmäßig gehen. Wähle Geschlossen, um den Deckel auf das Federhaus zu setzen, wie bei einer echten Uhr."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Feder, die man durch die offene Oberseite der Dose sieht, der Sockel, die beiden Kraftbalken und das schnelle Wiederaufziehen wurden hinzugefügt. Die Größen und die Kraftwerte sind erfunden. Brown zeichnet die Schnecke mit gleichmäßigen Stufen. Hier wurde ihre Kurve so berechnet, dass die Kraft gleich bleibt, deshalb werden die Stufen nach oben schmaler. Die Räder der Uhr, die die Schnecke antreibt, sind weggelassen.",
  values: {},
  text: "Schneckenkette und Federhaus, bei manchen Uhren, besonders englischer Bauart, der Antrieb. Die Schnecke rechts soll den Kraftverlust der Feder ausgleichen, während sie sich entspannt. Die Kette liegt auf dem kleinen Durchmesser der Schnecke, wenn die Uhr aufgezogen ist, denn dann hat die Feder die größte Kraft."
});
