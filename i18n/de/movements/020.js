M507.tr(20, {
  title: "Drei Rollen, Seile am Gewicht festgebunden",
  lede: "Drei Seile sind am Gewicht festgebunden, und jedes davon hilft beim Heben. Die Rollen hängen in einer Kette, deshalb zieht jedes Seil doppelt so stark wie das darunter. Zusammen heben sie das 7-Fache des Zugs an der Winde.",
  alt: "Drei Rollen hängen untereinander an einem Balken. Drei Seile steigen von einem flachen Gewicht auf, jedes läuft über eine Rolle. Das unterste Seil läuft nach unten zu einer kleinen Winde am Boden.",
  parts: {
    top: { name: "Obere Rolle", note: "Hängt am Balken und bleibt an ihrem Platz. Sie lenkt nur das oberste Seil um." },
    hanging: { name: "Hängende Rollen", note: "Jede hängt am Seil darüber. Sie gehen nach unten, während das Gewicht steigt, und die untere geht dreimal so schnell." },
    rope: { name: "Seile", note: "Drei Seile, jedes am Gewicht festgebunden. Setze mit der Auswahl rote Markierungen auf eines davon und beobachte, wie schnell es läuft." },
    weight: { name: "Gewicht", note: "Alle drei Seile heben es gleichzeitig." },
    winch: { name: "Winde", note: "Sie wickelt das unterste Seil auf. Sie übernimmt die Arbeit einer ziehenden Hand." }
  },
  controls: { k: { label: "Rote Markierungen auf", options: { "0": "Oberes Seil", "1": "Mittleres Seil", "2": "Unteres Seil" } } },
  readouts: { t: "Markiertes Seil", r: "Aufgewickelt", l: "Gewicht oben" },
  how: [
    "Jedes Seil ist mit einem Ende am Gewicht festgebunden. Es läuft nach oben über eine Rolle und wieder nach unten. Das unterste Seil geht zur Winde. Die anderen beiden halten jeweils die nächste Rolle darunter.",
    "Das unterste Seil zieht zweimal an seiner Rolle, einmal auf jeder Seite. Das Seil, das diese Rolle hält, zieht also doppelt so stark. Eine Rolle höher geschieht dasselbe noch einmal. Die drei Seile ziehen 1-, 2- und 4-mal so stark wie die Winde. Alle drei heben das Gewicht, deshalb erhält es das 7-Fache des Zugs der Winde.",
    "Sieh dir nun die Rollen an. Steigt das Gewicht, gehen die hängenden Rollen nach unten, die untere dreimal so schnell. Die Winde wickelt 7-mal so viel auf, wie das Gewicht steigt. Markiere das obere Seil, dann das untere: Jedes Seil weiter unten in der Kette zieht halb so stark, läuft aber doppelt so schnell."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown lässt das Seilende lose; die Winde wurde hinzugefügt, die daran zieht. Seine Regel für diese Zahlen verdoppelt die Kraft für jede bewegliche Rolle, das würde hier 4 ergeben. Aber seine Seile sind am Gewicht festgebunden, deshalb hebt jedes es auch direkt. Zählt man die Züge in der Zeichnung, ergibt sich 7, und das zeigt das Modell. Das Gewicht und die Größen sind erfunden. Echte Rollen reiben ein wenig, deshalb braucht eine echte etwas mehr Zug.",
  text: "Sind verschiedene Anordnungen von Rollen. Für diese Rollen gilt die folgende Regel: In einem Rollensystem, in dem jede Rolle von einer Schnur umfasst wird, die mit einem Ende an einem festen Punkt und mit dem anderen in der Mitte der beweglichen Rolle befestigt ist, ist die Wirkung des Ganzen gleich der Zahl 2, so oft mit sich selbst multipliziert, wie das System bewegliche Rollen hat."
});
