M507.tr(157, {
  title: "Winkelhebel und Pleuel",
  lede: "Eine sich drehende Scheibe zieht an einer Stange, und die Stange lässt einen Hebel mit einer Ecke, den Winkelhebel, schwingen. Der andere Arm des Winkelhebels schiebt eine zweite Stange auf und ab. So wird eine Drehbewegung zu einer geraden Hin-und-her-Bewegung an einer Stelle weit weg von der Scheibe.",
  alt: "Eine große Scheibe links mit einem Stift nahe ihrem Rand. Eine lange, dünne Stange läuft vom Stift zur Spitze eines Winkelhebels rechts. Sein anderer Arm reicht seitlich zu einer Stange, die durch eine Führung nach unten hängt.",
  parts: {
    disc: { name: "Scheibe", note: "Ein flaches Rad auf einer Welle. Es dreht sich gleichmäßig und treibt alles andere an." },
    pin: { name: "Stifte", note: "Runde Stifte, die die Teile verbinden. Achte auf den Stift an der Scheibe. Er läuft im Kreis herum." },
    link: { name: "Pleuel", note: "Eine lange Stange vom Stift an der Scheibe zur Spitze des Hebels. Ein Ende läuft herum, also schwankt die Stange beim Schieben und Ziehen." },
    lever: { name: "Winkelhebel", note: "Ein Hebel mit zwei Armen an einer Ecke. Er dreht sich in seiner Ecke auf einem festen Stift und schwingt hin und her." },
    rod: { name: "Gleitstange", note: "Eine Stange, die am Ende des unteren Arms des Hebels hängt. Eine feste Führung lässt sie sich nur auf und ab bewegen." }
  },
  controls: { r: { label: "Stift auf der Scheibe", options: { 40: "Nah an der Mitte", 55: "Mittel", 70: "Weit" } } },
  readouts: { rod: "Stange", lev: "Hebel", disc: "Scheibe" },
  how: [
    "Der Stift auf der Scheibe läuft im Kreis herum. Er zieht und schiebt die lange Stange. Die Stange lässt die Spitze des Hebels schwingen, also schwenkt der Hebel auf seinem festen Stift hin und her.",
    "Der untere Arm des Hebels schwingt dabei auf und ab. Er nimmt die Gleitstange mit, und die Führung hält diese Stange auf einer geraden Linie. Eine Umdrehung der Scheibe ergibt einen Weg nach oben und einen nach unten.",
    "Verstell den Stift auf der Scheibe. Probiere „Nah an der Mitte“ aus, dann „Weit“, und achte auf die Anzeige der Stange. Ein Stift weiter von der Mitte lässt den Hebel weiter schwingen, also geht die Gleitstange weiter."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Winkelhebel sitzt ein wenig weiter rechts, als Brown ihn zeichnet. Sonst würde das Pleuel klemmen, wenn der Stift nah am Hebel vorbeikommt. Die Welle, die Pfosten, der Sockel und die Führung sind erfunden. Der untere Arm endet in einem Stift, der in einer Nut im Kopf der Stange gleitet, weil die Armspitze auf einem kleinen Bogen schwingt. Die Stiftpositionen auf der Scheibe wurden zum Vergleich hinzugefügt.",
  values: {},
  text: "Eine Abwandlung der zuletzt beschriebenen Bewegung. Anstelle der Nut im Winkelhebel ist ein Pleuel eingesetzt."
});
