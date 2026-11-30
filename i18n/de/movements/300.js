M507.tr(300, {
  title: "Hemmung mit zwei Rädern",
  lede: "Zwei gezahnte Räder sitzen nebeneinander auf einer Welle, und ein Gewicht will sie drehen. Eine Halbscheibe auf der Schwingwelle einer Unruh steht ihnen im Weg. Sie lässt immer nur einen Zahn vorbei, erst von einem Rad und dann vom anderen.",
  alt: "Ein großes Rad von vorn gesehen, mit langen Hakenzähnen ringsum, und dicht dahinter ein zweites, gleiches Rad, dessen Zähne in den Lücken zu sehen sind. Unter den Rädern läuft eine dünne Welle von links nach rechts. In der Mitte der Welle, unter den untersten Zähnen, steht eine kleine aufrechte Platte, eine Halbscheibe von der Kante gesehen. Eine ringförmige Unruh mit aufgerollter Feder sitzt am rechten Ende der Welle.",
  parts: {
    front: { name: "Vorderes Rad", note: "Eines der beiden Hemmungsräder. Ein Gewicht, das nicht gezeigt wird, will beide ständig drehen. Jeder Zahn endet in einem kleinen Fuß. Achte auf den roten Zahn." },
    back: { name: "Hinteres Rad", note: "Das zweite Hemmungsrad, auf derselben Welle befestigt. Seine Zähne sitzen genau in der Mitte zwischen den Zähnen des vorderen Rades." },
    pallet: { name: "Halbscheibe", note: "Eine Halbscheibe, auf der Welle der Unruh zwischen den beiden Rädern befestigt. Ihre flachen Seiten halten die Zähne auf. Ihre gerade Oberkante ist schräg geschnitten, und die Zähne gleiten darüber. Sie heißt Palette." },
    balance: { name: "Unruh", note: "Ein Ring mit Gewichten auf einer langen Welle. Sie schwingt hin und her und wippt die Halbscheibe mit." },
    spring: { name: "Spiralfeder", note: "Eine feine aufgerollte Feder. Sie zieht die Unruh immer zurück zur Mitte, deshalb schwingt sie weiter." }
  },
  controls: { ib: { label: "Gewichte an der Unruh", presets: { "0.5": "Leicht", "1": "Mittel", "2": "Schwer" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Die untersten Zähne beider Räder laufen von rechts nach links, knapp über der Welle der Unruh. Die Halbscheibe steht quer in ihrem Weg. Ist die Unruh in die eine Richtung gedreht, steht die vordere Ecke der Halbscheibe oben und die hintere unten. Ein Zahn des vorderen Rades läuft gegen die flache Seite der Scheibe und bleibt stehen. Er drückt entlang der Welle, deshalb kann er die Unruh nicht drehen.",
    "Die Unruh schwingt zurück, und die vordere Ecke taucht ab. Sinkt die Oberkante unter den Zahn, rückt der Zahn darüber hinweg weiter. Die Kante ist schräg, deshalb schiebt der Zahn sie beim Hinübergleiten weiter nach unten. Dieser Stoß hält die Unruh in Gang. Ist der Zahn frei, springen beide Räder weiter, bis ein Zahn des hinteren Rades auf die flache Seite trifft, wo nun die hintere Ecke oben ist. Beim nächsten Schwung passiert dasselbe am hinteren Rad.",
    "Die Unruh und ihre Feder bestimmen das Tempo. Schwere Gewichte machen die Unruh träge beim Drehen, deshalb liegen die Schläge weiter auseinander. Probiere Leicht aus, dann Schwer, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns beiden Zeichnungen und seiner Beschreibung nachgebaut. Brown zeigt die Räder, die Welle und die Halbscheibe. Die Unruh, die Spiralfeder und ihr Pfosten, die Pfosten, der Sockel, die Schräge an der Halbscheibe und alle Größen sind erfunden. Das Gewicht, das die Räder dreht, fehlt. Die Reibung zwischen einem ruhenden Zahn und der Scheibe fehlt, und die Reibung, die den Schwung gleichmäßig hält, ist eine einfache Schätzung.",
  values: { " a min": " pro Minute" },
  text: "Eine Uhr- oder Taschenuhrhemmung. 300 ist eine Vorderansicht und 301 eine Seitenansicht. Auf die Palette wirken abwechselnd die Zähne des einen und des anderen von zwei Hemmungsrädern."
});
