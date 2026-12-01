M507.tr(114, {
  title: "Teilverzahntes Ritzel und zwei Zahnstangen",
  lede: "Ein kleines Zahnrad, das Ritzel, mit Zähnen nur auf einem Teil seines Umfangs dreht sich immer weiter. Es schiebt einen Rahmen in die eine Richtung, ruht einen Moment, dann schiebt es ihn zurück in die andere. Eine gleichmäßige Drehung wird zu Schub, Ruhe, Zug, Ruhe.",
  alt: "Ein ovaler ringförmiger Rahmen mit runden Enden, mit einer Reihe Zahnradzähne an der geraden Innenseite seiner Oberkante und einer weiteren an der Unterkante. Darin dreht sich ein kleines Zahnrad mit Zähnen nur auf einem Teil seines Umfangs. An jedem Ende des Rahmens ragt eine Stange heraus und gleitet durch einen Pfosten.",
  parts: {
    gear: { name: "Teilverzahntes Ritzel", note: "Ein kleines Zahnrad mit Zähnen nur auf einem Teil seines Umfangs. Es dreht sich die ganze Zeit. Achte auf den roten Streifen, um seine Umdrehungen zu zählen." },
    frame: { name: "Zahnstangenrahmen", note: "Ein Rahmen mit einer Reihe Zähne an der Innenseite seiner Oberkante und einer weiteren an seiner Unterkante. Jede Reihe heißt Zahnstange." },
    rod: { name: "Endstangen", note: "Zwei Stangen, an den Enden des Rahmens befestigt. Sie gleiten durch die Pfosten und halten den Rahmen auf gerader Bahn." }
  },
  controls: { k: { label: "Zähne am Ritzel", options: { "5": "5 Zähne", "6": "6 Zähne", "7": "7 Zähne" } } },
  readouts: { turns: "Ritzel", pos: "Rahmen" },
  how: [
    "Das Ritzel dreht sich die ganze Zeit im Uhrzeigersinn. Zuerst greifen seine Zähne in die obere Reihe. Die Oberseite eines Rades, das sich im Uhrzeigersinn dreht, bewegt sich nach rechts, deshalb wird der Rahmen nach rechts geschoben.",
    "Dann verlässt der letzte Zahn die obere Reihe, und der Rahmen bleibt stehen. Der glatte Teil des Umfangs zieht vorbei, ohne etwas zu berühren. Eine halbe Umdrehung später greift der erste Zahn in die untere Reihe. Die Unterseite des Rades bewegt sich nach links, deshalb wird der Rahmen zurück nach links geschoben. Dann ruht er wieder.",
    "Jeder Zahn am Ritzel bewegt den Rahmen einen Zahn weiter. Probiere 5 Zähne aus, dann 7, und achte darauf, wie weit der Rahmen wandert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Zähne bedecken weniger als die Hälfte des Umfangs des Ritzels, damit eine Reihe loslässt, bevor die andere erreicht wird. Sonst würde der Rahmen klemmen. Die Pfosten, der Sockel, die Platte dahinter, die Endstangen, die Maße und die Zahl der Zähne sind erfunden. Die Wahl von 5, 6 oder 7 Zähnen wurde zum Vergleich hinzugefügt.",
  values: { " turns": " Umdrehungen" },
  text: "Gleichförmige Kreisbewegung in hin- und hergehende geradlinige Bewegung, mittels eines Ritzels mit Zahnlücke, das abwechselnd die obere und die untere Zahnstange antreibt."
});
