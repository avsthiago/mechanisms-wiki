M507.tr(19, {
  title: "Rollen oben und am Gewicht",
  lede: "Drei Seile laufen jeweils unter einer kleinen Rolle am Gewicht durch, deshalb hebt jedes Seil es zweimal. Die oberen Rollen hängen in einer Kette, und jedes Seil zieht dreimal so stark wie das darunter. Zusammen heben sie das 26-Fache des Zugs an der Winde.",
  alt: "Drei Rollen, die immer kleiner werden, hängen untereinander an einem Balken. Darunter trägt ein flaches Gewicht drei kleine Rollen. Jedes Seil läuft vom Rahmen einer Rolle nach unten unter eine kleine Rolle, über die Rolle darüber und wieder nach unten. Das unterste Seil geht zu einer kleinen Winde.",
  parts: {
    top: { name: "Obere Rolle", note: "Hängt am Balken und bleibt an ihrem Platz. Das oberste Seil ist an ihrem Rahmen festgebunden." },
    hanging: { name: "Hängende Rollen", note: "Jede hängt am Seil darüber. Sie gehen nach unten, während das Gewicht steigt, und die untere geht viermal so schnell." },
    small: { name: "Rollen am Gewicht", note: "Drei kleine Rollen, fest am Gewicht. Unter jeder läuft ein Seil, deshalb hebt jedes Seil das Gewicht zweimal." },
    rope: { name: "Seile", note: "Drei Seile, jedes an den Rahmen einer Rolle darüber festgebunden. Setze mit der Auswahl rote Markierungen auf eines davon und beobachte, wie schnell es läuft." },
    weight: { name: "Gewicht", note: "Alle drei Seile heben es, jedes zweimal." },
    winch: { name: "Winde", note: "Sie wickelt das unterste Seil auf. Sie übernimmt die Arbeit einer ziehenden Hand." }
  },
  controls: { k: { label: "Rote Markierungen auf", options: { "0": "Oberes Seil", "1": "Mittleres Seil", "2": "Unteres Seil" } } },
  readouts: { t: "Markiertes Seil", r: "Aufgewickelt", l: "Gewicht oben" },
  how: [
    "Jedes Seil ist am Rahmen einer Rolle darüber festgebunden. Es läuft nach unten unter eine kleine Rolle am Gewicht, wieder nach oben über die Rolle darüber und erneut nach unten. Das unterste Seil geht zur Winde. Die anderen beiden halten jeweils die nächste Rolle darunter.",
    "Das unterste Seil zieht dreimal an seiner Rolle: einmal auf jeder Seite des Rades und einmal dort, wo es festgebunden ist. Das Seil, das diese Rolle hält, zieht also dreimal so stark wie die Winde. Eine Rolle höher macht dasselbe es zum 9-Fachen. Jedes Seil hebt das Gewicht zweimal, deshalb erhält das Gewicht das 2 + 6 + 18 = 26-Fache des Zugs der Winde.",
    "Der Preis ist viel Seil. Die Winde wickelt 26-mal so viel auf, wie das Gewicht steigt, deshalb bewegt sich das Gewicht kaum. Die untere Rolle rast viermal so schnell nach unten wie die mittlere. Markiere das obere Seil, dann das untere: Jedes Seil weiter unten in der Kette zieht ein Drittel so stark, läuft aber dreimal so schnell."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown lässt das Seilende lose; die Winde wurde hinzugefügt, die daran zieht. Seine Regel für diese Zahlen verdoppelt die Kraft für jede bewegliche Rolle. Das passt nicht zu dieser Zeichnung, weil die kleinen Rollen am Gewicht jedes Seil das Gewicht zweimal heben lassen. Zählt man die Züge in der Zeichnung, ergibt sich 26, und das zeigt das Modell. Das Gewicht und die Größen sind erfunden. Echte Rollen reiben ein wenig, deshalb braucht eine echte etwas mehr Zug.",
  text: "Sind verschiedene Anordnungen von Rollen. Für diese Rollen gilt die folgende Regel: In einem Rollensystem, in dem jede Rolle von einer Schnur umfasst wird, die mit einem Ende an einem festen Punkt und mit dem anderen in der Mitte der beweglichen Rolle befestigt ist, ist die Wirkung des Ganzen gleich der Zahl 2, so oft mit sich selbst multipliziert, wie das System bewegliche Rollen hat."
});
