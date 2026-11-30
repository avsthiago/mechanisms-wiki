M507.tr(72, {
  title: "Schwanzhammer",
  lede: "Ein sich drehendes Rad mit Nocken hebt einen schweren Hammer an und lässt ihn fallen, immer wieder. Jeder Nocken gibt einen Schlag. Alte Schmieden nutzten das, mit einem Wasserrad als Antrieb, um glühendes Eisen in Form zu schlagen.",
  alt: "Ein langer Hammerarm wippt auf einem Stift an seinem rechten Ende. Sein schwerer Kopf ruht links auf einem Eisenstab auf einem hohen Amboss. Unter der Mitte des Arms dreht sich ein Rad mit vier gebogenen Nocken, hebt den Arm an einem kurzen Zapfen an und lässt ihn dann fallen.",
  parts: {
    wiper: { name: "Nockenrad", note: "Ein Rad mit vier gebogenen Nocken. Jeder hebt den Hammer einmal pro Umdrehung an. Achte auf den roten Nocken, um die Umdrehungen zu zählen." },
    hammer: { name: "Hammer", note: "Ein schwerer Kopf an einem langen Arm, dem Hammerstiel. Der Arm wippt auf einem Stift an seinem rechten Ende." },
    lug: { name: "Zapfen", note: "Ein kurzer Knauf unter dem Arm. Die Nocken drücken darauf, um den Hammer anzuheben." },
    work: { name: "Eisenstab", note: "Das glühende Eisen, das in Form gebracht wird. Es liegt auf dem Amboss, einem schweren Block, der jeden Schlag aufnimmt." }
  },
  controls: { cams: { label: "Nocken auf dem Rad", options: { "2": "Zwei", "4": "Vier", "6": "Sechs" } } },
  readouts: { turns: "Rad", blows: "Schläge" },
  how: [
    "Das Rad dreht sich im Uhrzeigersinn. Ein Nocken gleitet unter den Zapfen und drückt ihn nach oben. Der Arm wippt auf seinem Stift, der Kopf am fernen Ende steigt also noch höher als der Zapfen.",
    "Wenn die Spitze des Nockens am Zapfen vorbeigleitet, hält nichts den Hammer mehr oben. Er fällt durch sein eigenes Gewicht und trifft das Eisen. Bei vier Nocken gibt das Rad vier Schläge in jeder Umdrehung.",
    "Probiere zwei, vier und sechs Nocken aus und vergleiche die Schläge mit den Umdrehungen des Rades. Probiere dann sechs Nocken bei höchster Drehzahl aus. Achte darauf, ob der Hammer Zeit hat, ganz zu fallen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die genaue Form der Nocken, der Pfosten, der die Welle des Rades hält, der Stift und die Wangen, auf denen der Arm wippt, und der Eisenstab sind erfunden. Der Hammer fällt frei durch sein eigenes Gewicht, wie ein echter. Die Wahl von zwei oder sechs Nocken wurde zum Vergleichen hinzugefügt.",
  values: { " turn": " Umdrehung", " turns": " Umdrehungen" },
  text: "Ist eine Schwanzhammer-Bewegung, bei der die Umdrehung des Nocken- oder Daumenrades B den Hammer A bei jeder Umdrehung viermal anhebt."
});
