M507.tr(161, {
  title: "Fliehkraftregler",
  lede: "Eine sich drehende, senkrechte Welle trägt an Armen zwei schwere Kugeln. Je schneller sie sich dreht, desto weiter fliegen die Kugeln nach außen und desto höher steigt die Hülse unter ihnen. Die Hülse bewegt einen Hebel, der das Dampfventil ein wenig schließt, damit die Maschine gleichmäßig läuft.",
  alt: "Eine waagerechte Welle mit einem Kegelrad oben dreht eine senkrechte Spindel. Zwei Arme hängen am oberen Ende der Spindel, jeder mit einer schweren Kugel. Zwei Laschen verbinden die Arme mit einer Hülse auf der Spindel. Ein Hebel unter der Hülse reicht nach links und hebt eine runde Platte vor einer Rohröffnung.",
  parts: {
    drive: { name: "Zahnräder und Spindel", note: "Die Maschine dreht die waagerechte Welle. Zwei Kegelräder geben die Drehung an die senkrechte Spindel weiter." },
    arms: { name: "Arme und Laschen", note: "Die Arme hängen am oberen Ende der Spindel. Die Laschen verbinden die Arme mit der Hülse darunter." },
    balls: { name: "Kugeln", note: "Schwere Kugeln an den Armen. Achte darauf, wie sie nach außen schwingen, wenn die Drehzahl steigt." },
    sleeve: { name: "Hülse und Hebel", note: "Die Hülse gleitet an der Spindel hoch, wenn die Kugeln nach außen fliegen. Sie hebt einen Hebel, der sich nicht dreht." },
    valve: { name: "Ventil", note: "Eine runde Platte gleitet vor dem Dampfrohr. Je höher sie steigt, desto weniger Dampf kommt durch." }
  },
  controls: { load: { label: "Gewicht der Hülse", options: { light: "Leicht", mid: "Mittel", heavy: "Schwer" } } },
  speed: { label: "Drehzahl der Maschine", unit: " U/min" },
  readouts: { ang: "Armwinkel", lift: "Hülse oben", open: "Ventil offen" },
  how: [
    "Die Maschine dreht eine waagerechte Welle. Zwei Kegelräder drehen die senkrechte Spindel. Die Kugeln drehen sich mit ihr herum. Sich drehende Dinge wollen nach außen fliegen, also schwingen die Kugeln von der Spindel weg und ziehen die Arme nach oben.",
    "Die Laschen verbinden die Arme mit einer Hülse, die auf der Spindel gleitet. Wenn die Kugeln nach außen schwingen, steigt die Hülse. Ein Hebel darunter hebt eine runde Platte vor dem Dampfrohr. Weniger Dampf erreicht die Maschine, also wird sie langsamer. Wenn sie langsamer wird, sinken die Kugeln, die Platte fällt, und mehr Dampf strömt.",
    "Schieb den Regler für die Drehzahl von langsam zu schnell und achte auf den Armwinkel und das Ventil. Probiere dann eine schwere Hülse aus. Sie hält die Kugeln unten, also brauchen sie mehr Drehzahl, um zu steigen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die Kegelräder von vorn, mit der gezahnten Fläche zum Betrachter. Hier dreht sich die gezahnte Fläche weg, damit du sehen kannst, wie die Räder ineinandergreifen. Der Ständer, die Wand, die Lager, der Hebel auf seinem Pfosten, die Lasche zur Hülse, das Rohr und die runde Platte sind erfunden. Das Gewicht der Kugeln, die Armlängen und die Schwerkraft sind so gewählt, dass es richtig aussieht. Die Wahl des Hülsengewichts wurde zum Vergleich ergänzt.",
  values: {},
  text: "Fliehkraftregler für Dampfmaschinen. Die mittlere Spindel mit den daran befestigten Armen und Kugeln wird von der Maschine über die Kegelräder oben angetrieben, und die Kugeln fliegen durch die Fliehkraft von der Mitte nach außen. Steigt die Drehzahl der Maschine, so fliegen die Kugeln weiter von der Mitte weg und heben dadurch den Schieber unten und verringern so die Öffnung des Regelventils, das mit diesem Schieber verbunden ist. Eine Abnahme der Drehzahl bewirkt das Gegenteil."
});
