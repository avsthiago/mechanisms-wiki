M507.tr(301, {
  title: "Zweirad-Hemmung, Seitenansicht",
  lede: "Zwei Zahnräder sitzen nebeneinander auf einer Welle. Hier siehst du sie von der Kante. Ein Gewicht will sie drehen. Eine Halbscheibe schaukelt zwischen ihnen hin und her und lässt jeweils einen Zahn durch, erst von dem einen Rad, dann von dem anderen.",
  alt: "Zwei dünne Räder von der Kante gesehen, wie zwei aufrechte Streifen mit einer Lücke dazwischen, oben durch eine Welle verbunden. Unten zwischen den beiden Streifen sitzt eine Halbscheibe, die runde Seite nach unten und die gerade Kante nach oben. Mitten hindurch läuft eine dünne Welle, von vorn als kleiner Kreis zu sehen.",
  parts: {
    front: { name: "Rechtes Rad", note: "Eines der beiden Hemmungsräder, von der Kante gesehen. Ein Gewicht, das nicht gezeigt wird, will immer beide drehen. Seine untersten Zähne kommen auf dich zu. Achte auf den roten Zahn." },
    back: { name: "Linkes Rad", note: "Das zweite Hemmungsrad, auf derselben Welle befestigt. Seine Zähne sitzen genau in der Mitte zwischen den Zähnen des rechten Rads." },
    pallet: { name: "Halbscheibe", note: "Eine Halbscheibe auf der Unruhwelle, zwischen den beiden Rädern. Ihre flache Seite hält die Zähne an. Ihre gerade Oberkante schaukelt wie eine Wippe, und die Zähne gleiten darüber. Sie heißt Palette." },
    balance: { name: "Unruh", note: "Ein Ring mit Gewichten am fernen Ende der langen Welle. Er schwingt hin und her und schaukelt die Halbscheibe mit. Hier ist er blass gezeichnet. Wähle ihn aus, dann siehst du ihn voll." },
    spring: { name: "Unruhfeder", note: "Eine feine, aufgerollte Feder am fernen Ende der langen Welle. Sie zieht die Unruh zur Mitte zurück, und so schwingt sie immer weiter." }
  },
  controls: { ib: { label: "Gewichte an der Unruh", presets: { "0.5": "Leicht", "1": "Mittel", "2": "Schwer" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Du schaust entlang der Unruhwelle. Die untersten Zähne beider Räder kommen direkt auf dich zu, knapp über der Welle. Die Halbscheibe steht quer in ihrem Weg. Achte darauf, wie ihre gerade Oberkante wie eine Wippe schaukelt. Wenn ihr rechtes Ende oben ist, läuft ein Zahn des rechten Rads gegen die flache Seite der Scheibe und bleibt stehen.",
    "Die Unruh schwingt zurück, und das rechte Ende senkt sich. Sinkt die Kante unter den Zahn, läuft der Zahn darüber hinweg. Die Kante ist schräg geschnitten, deshalb drückt der Zahn sie beim Gleiten noch weiter nach unten. Dieser Stoß hält die Unruh in Schwung. Ist der Zahn frei, springen beide Räder weiter, bis ein Zahn des linken Rads auf die flache Seite trifft, wo jetzt das linke Ende oben ist. Beim nächsten Schwung geschieht dasselbe mit dem linken Rad.",
    "Die Unruh und ihre Feder bestimmen das Tempo. Schwere Gewichte machen die Unruh träge, darum liegen die Schläge weiter auseinander. Probiere Leicht aus, dann Schwer, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns beiden Zeichnungen und seiner Beschreibung nachgebaut. Brown zeigt die Räder, die Welle und die Halbscheibe. Die Unruh, die Unruhfeder mit ihrem Pfosten, die Pfosten, der Sockel, die Schräge an der Halbscheibe und alle Maße sind erfunden. Die Unruh, die Unruhfeder und der Ständer sind blass gezeichnet, damit man die Räder und die Halbscheibe gut sieht. Das Gewicht, das die Räder dreht, fehlt. Die Reibung zwischen einem ruhenden Zahn und der Scheibe fehlt ebenfalls, und die Reibung, die den Ausschlag gleichmäßig hält, ist nur grob geschätzt.",
  values: { " a min": " pro Minute" },
  text: "Eine Hemmung für Uhren und Taschenuhren; 300 ist eine Vorderansicht und 301 eine Seitenansicht. Auf die Palette wirken abwechselnd die Zähne des einen und des anderen von zwei Hemmungsrädern."
});
