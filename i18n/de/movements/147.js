M507.tr(147, {
  title: "Flügelregler",
  lede: "Ein drehender Arm trägt zwei große flache Flügel. Je schneller er läuft, desto stärker drückt die Luft gegen sie, und desto mehr bleibt der Arm zurück und steigt. Das hebt einen Hebel, der den Dampf abdrosselt, sodass die Maschine gleichmäßig läuft.",
  alt: "Ein waagerechter Kreuzkopf mit zwei hohen flachen Flügeln an seinen Enden dreht sich auf einer aufrechten Spindel. Eine schwere runde Kugel sitzt oben darauf, mit einem Ring darüber. Zwei kleine Rollen unter den Armen liegen auf schrägen Stufen einer runden Platte, die an der Spindel befestigt ist. Ein langer Hebel von der Oberseite der Kugel endet rechts an einem Pfosten, an dem eine kurze Stange hängt.",
  parts: {
    drive: { name: "Antriebswelle und Schrägen", note: "Die Maschine dreht diese aufrechte Welle, Spindel genannt. Eine runde Platte darauf hat zwei schräge Stufen, Schrägen genannt, die den Kreuzkopf herumschieben." },
    cross: { name: "Kreuzkopf und Kugel", note: "Er sitzt lose auf der Spindel. Seine Rollen liegen auf den Schrägen. Er ist schwer und sinkt darum zurück, wenn das Tempo fällt." },
    fans: { name: "Flügel", note: "Flache Bretter an den Enden der Arme. Die Luft drückt gegen sie. Achte darauf, wie sie hinter der Spindel zurückbleiben, wenn diese schneller wird." },
    out: { name: "Hebel und Stange", note: "Ein Bund oben auf der Kugel hebt ein Ende des Hebels. Die Stange am Hebel führt zum Dampfventil der Maschine." }
  },
  controls: { weight: { label: "Gewicht des Kreuzkopfs", options: { light: "Leicht", drawn: "Mittel", heavy: "Schwer" } } },
  speed: { label: "Drehzahl der Maschine" },
  readouts: { lag: "Flügel bleiben zurück", lift: "Kreuzkopf oben" },
  how: [
    "Die Maschine dreht die Spindel. Eine runde Platte auf der Spindel hat zwei schräge Stufen. Der Kreuzkopf sitzt lose auf der Spindel, und zwei Rollen unter seinen Armen liegen auf den Schrägen. Die Schrägen schieben den Kreuzkopf also herum. Zwei große flache Flügel sind an seinen Armen befestigt.",
    "Die Luft drückt gegen die Flügel, und je schneller sie sind, desto stärker drückt sie. Bei niedrigem Tempo ist der Druck klein, und das Gewicht hält die Rollen unten an den Schrägen. Bei höherem Tempo bleiben die Flügel hinter der Spindel zurück, und die Rollen steigen. Das hebt den Kreuzkopf und die Kugel. Der Hebel zieht dann die Stange nach oben, was das Dampfventil ein wenig schließt. Wird die Maschine langsamer, zieht das Gewicht ihn zurück nach unten, und das Ventil öffnet sich.",
    "Schieb den Regler für die Drehzahl von langsam nach schnell und achte auf das Zurückbleiben und den Hub. Probiere dann einen schweren Kreuzkopf aus. Er braucht ein höheres Tempo, bevor er zu steigen beginnt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet die Rollen auf gebogenen Schrägen unter den Armen. Hier sind die Schrägen zwei schräge Stufen auf einer runden Platte an der Spindel. Der Sockel, die lange Bodenplatte, der Pfosten und der Drehpunkt des Hebels, die hängende Stange, die Maße und die Stärke des Luftdrucks sind erfunden. Der Kreuzkopf steigt gleichmäßig, wenn das Tempo steigt. Die Wahl des Gewichts wurde zum Vergleich ergänzt.",
  text: "Dampfmaschinenregler. Die Wirkungsweise ist folgende: Läuft die Maschine an, dreht sich die Spindel und nimmt den Kreuzkopf mit, an dem Flügel befestigt sind und an dem auch zwei Reibrollen sitzen, die auf zwei kreisförmigen schiefen Ebenen laufen, die fest an der Mittelwelle angebracht sind; der Kreuzkopf sitzt lose auf der Welle. Der Kreuzkopf ist schwer gemacht oder hat eine Kugel oder ein anderes Gewicht und wird von den kreisförmigen schiefen Ebenen mitgenommen. Steigt die Drehzahl der Mittelwelle, so neigt der Luftwiderstand gegen die Flügel dazu, die Drehung des Kreuzkopfes zu verzögern; die Reibrollen laufen daher die schiefen Ebenen hinauf und heben den Kreuzkopf, an dessen oberem Teil ein Hebel angeschlossen ist, der auf das Regelventil der Maschine wirkt."
});
