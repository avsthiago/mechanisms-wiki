M507.tr(211, {
  title: "Aussetzendes Ritzel mit Sperrkurve",
  lede: "Ein großes Zahnrad dreht sich die ganze Zeit, aber das kleine Zahnrad daneben, das Ritzel, dreht sich nur ab und zu. Jedes Mal, wenn sich das große Rad einmal dreht, macht das kleine genau eine Umdrehung und bleibt dann stehen. Während es wartet, ist es festgesperrt und kann nicht wandern.",
  alt: "Ein großes Zahnrad mit Zähnen nur auf einem Teil des Randes, der übrige Rand ist glatt. Links daneben ein kleines Zahnrad mit einem gebogenen Arm vorne und einer grünen Platte dahinter, deren Rand so ausgehöhlt ist, dass er zum glatten Rand passt. Ein kleiner Stift steht auf der Fläche des großen Rades, kurz vor den Zähnen.",
  parts: {
    wheel: { name: "Großes Zahnrad", note: "Es dreht sich gleichmäßig. Auf etwa einem Drittel des Randes hat es Zähne, der Rest ist glatt. Achte auf den roten Stift auf seiner Fläche." },
    pinion: { name: "Kleines Zahnrad", note: "Es hat rundherum Zähne. Es dreht sich einmal, wenn die Zähne des großen Rades vorbeikommen, dann wartet es." },
    guide: { name: "Führungsstück", note: "Ein Arm vorne am kleinen Zahnrad. Der Stift am großen Rad stößt dagegen und setzt das kleine Rad in Bewegung, damit die ersten Zähne sauber ineinandergreifen." },
    lock: { name: "Sperrplatte", note: "Eine Platte hinter dem kleinen Zahnrad. Ihr Rand ist in derselben Rundung ausgehöhlt wie der glatte Rand des großen Rades. So hält sie das kleine Rad fest, solange der Rand vorbeigleitet." }
  },
  readouts: { out: "Kleines Zahnrad", n: "Umdrehungen" },
  how: [
    "Das große Zahnrad dreht sich gleichmäßig. Die meiste Zeit steht das kleine still. Dann trifft der rote Stift des großen Rades auf den gebogenen Arm am kleinen. Das kleine Rad setzt sich in Bewegung, die Zähne greifen ineinander und nehmen es einmal ganz mit herum. Dann bleibt es wieder stehen.",
    "Hinter dem kleinen Zahnrad liegt eine grüne Platte. Ihr Rand ist in derselben Rundung ausgehöhlt wie der glatte Rand des großen Rades. Solange der glatte Rand vorbeikommt, gleitet er in dieser Mulde entlang. Die Platte kann sich nicht drehen, ohne am Rand anzustoßen, also ist das kleine Rad festgesperrt. Wo das große Rad Zähne hat, ist die glatte Scheibe dahinter ausgeschnitten, und die grüne Platte kann frei herumschwingen.",
    "Schau auf die Anzeige der Umdrehungen. Jede Umdrehung des großen Rades zählt genau eine dazu. Stell die Geschwindigkeit ganz niedrig und sieh, wie der Stift das kleine Rad anschiebt, bevor der erste Zahn ankommt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Platte und der Sockel, die die Wellen halten, die Größen, die Zähnezahlen und die Form des Führungsstücks sind erfunden. Browns Sperrstück und Führung sind schwer zu erkennen, darum sitzt die Sperrplatte hier hinter dem kleinen Zahnrad, und der glatte Rand des großen Rades ist eine Scheibe hinter den Zähnen. Die Bewegung ist so berechnet, dass Stift und Zähne das kleine Rad genau eine Umdrehung weiterschieben und nichts reibt. Wie bei einer echten Maschine beginnt und endet die Bewegung des kleinen Rades mit einem kleinen Stoß.",
  values: { " turns": " Umdrehungen", " turn": " Umdrehung" },
  text: "Eine ununterbrochene Drehbewegung des großen Rades erzeugt eine aussetzende Drehbewegung der Ritzelwelle. Der Teil des Ritzels, der neben dem Rad gezeigt ist, ist in derselben Kurve geschnitten wie der glatte Teil des Radumfangs und dient daher als Sperre, solange das Rad einen Teil einer Umdrehung ausführt, bis der Stift am Rad gegen das Führungsstück des Ritzels stößt. Dann beginnt die Ritzelwelle eine weitere Umdrehung."
});
