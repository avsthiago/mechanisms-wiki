M507.tr(305, {
  title: "Einstifthemmung",
  lede: "Die meisten Hemmungsräder haben viele Zähne. Dieses hier ist eine winzige Scheibe mit einem einzigen Stift, der neben der Mitte sitzt. Die Scheibe dreht sich bei jedem Pendelschwung eine halbe Umdrehung, und der Stift gibt dem Pendel unterwegs einen Stoß.",
  alt: "Ein flaches Pendel in Form einer Birne, oben schmal, wo es an einem Stift hängt, und weiter unten breit. Im breiten Teil ist eine Öffnung. Zwei eckige Klötze stehen in der Öffnung, einer in der oberen linken Ecke und einer in der unteren rechten Ecke. Hinter der Öffnung sitzt eine kleine Scheibe mit einem Stift nahe am Rand, und der Stift sitzt zwischen den beiden Klötzen. Zwei runde Gewichte sitzen nahe am unteren Ende der Platte, und darunter hängt eine Stange mit einem Pendelgewicht.",
  parts: {
    wheel: { name: "Scheibe und Stift", note: "Ein Gewicht, das nicht gezeigt wird, will die kleine Scheibe immer gegen den Uhrzeigersinn drehen. Der rote Stift ragt abseits der Mitte aus ihrer Fläche. Achte darauf, wie der Stift sich jeweils eine halbe Umdrehung weiterbewegt." },
    pallets: { name: "Paletten", note: "Zwei Klötze, die in der Öffnung des Pendels befestigt sind. Jeder hat eine waagerechte Fläche, auf der der Stift ruht, und eine senkrechte Fläche, an der der Stift schiebt." },
    pend: { name: "Pendel", note: "Eine flache Platte, die oben auf dem Stift schwingt und die beiden Paletten trägt. Ihre Länge bestimmt, wie schnell sie schwingt." }
  },
  controls: { len: { label: "Pendellänge", presets: { "350": "Kurz", "400": "Mittel", "450": "Lang" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag" },
  how: [
    "Die Scheibe will sich immer gegen den Uhrzeigersinn drehen. Der Stift sitzt rechts an der Scheibe und will aufsteigen, aber er wird unter der waagerechten Fläche der oberen Palette aufgehalten. Das Pendel schwingt weiter, und die waagerechte Fläche gleitet einfach über den Stift. Die Scheibe steht völlig still.",
    "Schwingt das Pendel nach links, gleitet die Ecke der oberen Palette vom Stift ab. Der Stift kann nun über den höchsten Punkt seines Kreises laufen. Dabei drückt er gegen die senkrechte Fläche der Palette und schiebt das Pendel weiter nach links. Eine halbe Umdrehung später kommt der Stift links nach unten und landet auf der waagerechten Fläche der unteren Palette. Beim Zurückschwingen gleitet diese Palette weg, der Stift läuft darunter herum und schiebt das Pendel nach rechts.",
    "Das Pendel bestimmt das Tempo, und die Scheibe macht bei jedem Schlag eine halbe Umdrehung. Ein langes Pendel schwingt langsamer, darum liegen die Schläge weiter auseinander. Probiere Kurz aus, dann Lang, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Die Form der beiden Paletten wurde aus seinen Worten abgeleitet, als einfache Klötze mit einer waagerechten und einer senkrechten Fläche. Die waagerechten Flächen sind ganz leicht gebogen, als Teile von Kreisen um den oberen Stift, damit der ruhende Stift nicht bewegt wird. Die Stange und das Pendelgewicht unter der Platte, die Rückplatte, der Sockel und die Maße sind erfunden. Die beiden runden Teile nahe am unteren Ende der Platte gelten als Gewichte. Das Gewicht, das die Scheibe dreht, fehlt, und sein Zug wird als gleichmäßig angenommen. Der Stift gleitet ohne Reibung auf den Paletten, und nur das Pendel und die Scheibe werden ein wenig gebremst.",
  values: { " a min": " pro Minute" },
  text: "Eine Pendelhemmung mit einem einzigen Stift. Das Hemmungsrad ist eine sehr kleine Scheibe mit einem einzelnen exzentrischen Stift; es macht bei jedem Schlag des Pendels eine halbe Umdrehung und gibt den Impuls auf den senkrechten Flächen der Paletten, deren waagerechte Flächen ruhende sind. Dies lässt sich auch bei Taschenuhren anwenden."
});
