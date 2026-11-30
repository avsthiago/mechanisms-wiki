M507.tr(21, {
  title: "Zwei Rollen, Seile am Gewicht festgebunden",
  lede: "Zwei Seile sind am Gewicht festgebunden, und beide helfen beim Heben. Die untere Rolle hängt am oberen Seil, deshalb zieht dieses Seil doppelt so stark wie die Winde. Zusammen heben sie das 3-Fache des Zugs an der Winde.",
  alt: "Zwei Rollen hängen untereinander an einem Balken. Zwei Seile steigen von einem flachen Gewicht auf, jedes läuft über eine Rolle. Das untere Seil läuft nach unten zu einer kleinen Winde am Boden.",
  parts: {
    top: { name: "Obere Rolle", note: "Hängt am Balken und bleibt an ihrem Platz. Sie lenkt nur das obere Seil um." },
    hanging: { name: "Hängende Rolle", note: "Hängt am oberen Seil. Sie geht nach unten, während das Gewicht steigt, und zwar genauso schnell." },
    rope: { name: "Seile", note: "Zwei Seile, jedes am Gewicht festgebunden. Setze mit der Auswahl rote Markierungen auf eines davon und beobachte, wie schnell es läuft." },
    weight: { name: "Gewicht", note: "Beide Seile heben es gleichzeitig." },
    winch: { name: "Winde", note: "Sie wickelt das untere Seil auf. Sie übernimmt die Arbeit einer ziehenden Hand." }
  },
  controls: { k: { label: "Rote Markierungen auf", options: { "0": "Oberes Seil", "1": "Unteres Seil" } } },
  readouts: { t: "Markiertes Seil", r: "Aufgewickelt", l: "Gewicht oben" },
  how: [
    "Jedes Seil ist mit einem Ende am Gewicht festgebunden. Es läuft nach oben über eine Rolle und wieder nach unten. Das untere Seil geht zur Winde. Das obere Seil hält die hängende Rolle.",
    "Das untere Seil zieht zweimal an seiner Rolle, einmal auf jeder Seite. Das obere Seil, das diese Rolle hält, zieht also doppelt so stark wie die Winde. Beide Seile heben das Gewicht: einen Anteil das untere Seil und zwei das obere. Das ergibt das 3-Fache des Zugs der Winde.",
    "Sieh dir nun die hängende Rolle an. Steigt das Gewicht, kommt ihm die Rolle genauso schnell entgegen. Die Winde wickelt 3-mal so viel auf, wie das Gewicht steigt. Markiere das obere Seil, dann das untere: Das untere Seil zieht halb so stark, läuft aber doppelt so schnell."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown lässt das Seilende lose; die Winde wurde hinzugefügt, die daran zieht. Seine Regel für diese Zahlen verdoppelt die Kraft für jede bewegliche Rolle, das würde hier 2 ergeben. Aber seine Seile sind am Gewicht festgebunden, deshalb hebt jedes es auch direkt. Zählt man die Züge in der Zeichnung, ergibt sich 3, und das zeigt das Modell. Das Gewicht und die Größen sind erfunden. Echte Rollen reiben ein wenig, deshalb braucht eine echte etwas mehr Zug.",
  text: "Sind verschiedene Anordnungen von Rollen. Für diese Rollen gilt die folgende Regel: In einem Rollensystem, in dem jede Rolle von einer Schnur umfasst wird, die mit einem Ende an einem festen Punkt und mit dem anderen in der Mitte der beweglichen Rolle befestigt ist, ist die Wirkung des Ganzen gleich der Zahl 2, so oft mit sich selbst multipliziert, wie das System bewegliche Rollen hat."
});
