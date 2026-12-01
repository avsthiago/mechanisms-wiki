M507.tr(253, {
  title: "Fliehkraft-Fanghaken",
  lede: "Eine Sicherung für die Trommel, die ein Grubenseil aufwickelt. Dreht sich die Trommel je zu schnell, fliegen Haken aus ihr heraus und fangen sich an festen Bolzen. Die Trommel hält an, bevor die Last den Schacht hinunterstürzen kann.",
  alt: "Eine große runde Platte mit drei runden Bolzen. Davor dreht sich eine Trommel, die eine kleinere Scheibe mit drei langen Haken auf Stiften trägt. Ein Seil läuft über die Trommel und hängt auf beiden Seiten herunter.",
  parts: {
    drum: { name: "Trommel und Scheibe", note: "Das Seil ist auf die Trommel gewickelt. Die Scheibe dahinter dreht sich mit der Trommel und trägt die Haken." },
    hooks: { name: "Haken", note: "Drei Haken auf Stiften nahe der Mitte der Scheibe. Federn halten sie eingeklappt. Achte darauf, wie sie ausschwingen, wenn die Trommel zu schnell läuft." },
    springs: { name: "Federn", note: "Jede Feder zieht ihren Haken gegen einen kleinen Anschlag. Eine schnellere Trommel schleudert den Haken stärker hinaus, und über einer bestimmten Drehzahl verliert die Feder." },
    frame: { name: "Rahmen und Bolzen", note: "Eine Platte, an der Seite des Grubenschachts befestigt, mit drei kräftigen Bolzen. Ein Haken, der hinausfliegt, fängt sich an einem von ihnen." },
    rope: { name: "Seil", note: "Läuft über die Trommel und den Schacht hinunter. Die roten Markierungen zeigen, in welche Richtung es läuft." }
  },
  controls: { run: { label: "Trommel", options: { safe: "Normale Drehzahl", fast: "Durchgehend" } } },
  readouts: { w: "Trommel", h: "Haken" },
  how: [
    "Die Trommel wickelt das Seil auf, das einen Förderkorb oder eine Ladung Erz hinunterlässt. Bei normaler Drehzahl bleiben die Haken an der Scheibe angelegt. Ihre Spitzen laufen innerhalb der Bolzen vorbei, also berührt nichts.",
    "Jeder Haken wird von einer Feder eingezogen. Beim Drehen der Trommel wird der Haken aber auch nach außen geschleudert, wie ein Stein an einer Schnur. Dieser Zug nach außen wächst schnell: Bei doppelter Drehzahl ist er viermal so stark. Über einer bestimmten Drehzahl schlägt er die Feder, und der Haken schwingt aus.",
    "Ein ausgeschwungener Haken reicht über die Bolzen hinaus. Der nächste Bolzen, auf den er trifft, landet in der Krümmung des Hakens, und die Trommel steht sofort. Probiere die normale Drehzahl, dann Durchgehend, und achte darauf, welcher Haken fängt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die Haken ausgeschwungen; die eingeklappte Stellung, die Federn und die kleinen Anschläge wurden dazugefügt, um zu zeigen, wie sie bei normaler Drehzahl gehalten werden. Die Seilenden, die Größen und die Drehzahlen sind erfunden. Brown sagt auch, die Trommel solle eine eigene Feder haben, um den Ruck beim Anhalten abzufedern; die ist weggelassen, also hält sie hier sofort an.",
  values: { "caught": "gefangen", "freeing": "löst sich", "held in": "eingezogen", "folding in": "klappt ein", "flying out": "fliegt aus" },
  text: "Fliehkraft-Fanghaken, um Unfälle zu verhüten, wenn die Maschine bricht, die in Bergwerken Arbeiter, Erze usw. hebt und senkt. A ist ein Gestell, an der Seite des Schachts des Bergwerks befestigt, mit festen Bolzen D daran. Die Trommel, auf die das Seil gewickelt ist, hat einen Flansch B, an dem die Fanghaken befestigt sind. Nimmt die Trommel eine gefährlich schnelle Bewegung an, so fliegen die Haken durch die Fliehkraft aus, und einer oder der andere oder alle fassen die Bolzen D und halten die Trommel an und damit das Sinken dessen, was am Seil hängt. Die Trommel sollte außerdem eine Feder haben, sonst könnte der Ruck beim plötzlichen Anhalten des Seils schlimmere Folgen haben als seine schnelle Bewegung."
});
