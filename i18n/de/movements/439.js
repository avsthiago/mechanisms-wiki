M507.tr(439, {
  title: "Selbstentleerender Eimer",
  lede: "Ein Eimer und ein schweres Gewicht hängen an den zwei Enden einer Schnur über einer Rolle. Wasser, das in den Eimer fällt, macht ihn schwerer, also sinkt er. Unten öffnet sich ein Ventil, das Wasser läuft aus, und das Gewicht zieht den Eimer wieder hoch. Ein gleichmäßiger Wasserstrom ergibt eine Auf-und-ab-Bewegung.",
  alt: "Eine Rolle auf einem Pfosten mit einer Schnur darüber. Rechts hängt ein Holzeimer unter einem Trog, der Wasser hineingießt. Links hängt ein schweres Gewicht. Unter dem Eimer ragt, über dem Boden, eine kurze Ventilstange heraus.",
  parts: {
    pulley: { name: "Rolle", note: "Ein Rad auf einem Pfosten, über das die Schnur läuft. Es dreht sich in die eine Richtung, wenn der Eimer sinkt, und zurück, wenn er steigt." },
    cord: { name: "Schnur", note: "Verbindet den Eimer mit dem Gewicht. Geht die eine Seite nach unten, geht die andere nach oben." },
    bucket: { name: "Eimer", note: "Füllt sich aus dem Trog. Sein Gewicht ändert sich, wenn Wasser hereinkommt und hinausgeht, und das setzt ihn in Bewegung." },
    weight: { name: "Gegengewicht", note: "Schwerer als der leere Eimer, leichter als der volle. Es gewinnt, wenn der Eimer leer ist, und verliert, wenn er voll ist." },
    valve: { name: "Ventilstange", note: "Eine kurze Stange unter dem Eimer. Stößt sie auf den Boden, wird sie hochgedrückt und öffnet das Loch, sodass das Wasser ausläuft. Achte auf sie." }
  },
  controls: { flow: { label: "Eingegossenes Wasser", presets: { 1: "Ein Rinnsal", 2: "Gleichmäßig", 5: "Eine Flut" } } },
  readouts: { w: "Wasser", v: "Ventil", n: "Auslösungen" },
  how: [
    "Wasser fließt aus dem Trog in den Eimer. Wird der Eimer schwerer, beginnt er zu sinken, und das Gewicht auf der anderen Seite der Rolle wird hochgezogen.",
    "Stößt die Stange unter dem Eimer auf den Boden, wird sie hochgedrückt und öffnet ein Loch im Boden. Das Wasser läuft aus. Nun ist der Eimer leichter als das Gewicht, also sinkt das Gewicht, und der Eimer wird zurück zum Trog gehoben. Das Ventil schließt sich, sobald es den Boden verlässt.",
    "Probiere ein Rinnsal aus: Der Eimer braucht lange, bis er voll ist, also wartet er oben. Probiere eine Flut aus: Er füllt sich beim Aufsteigen so schnell, dass er umkehrt, bevor er oben ankommt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Pfosten hinter der Rolle, der Boden und der Trog sind erfunden, damit die Maschine steht. Die Gewichte, die Größe des Lochs und die Geschwindigkeiten sind so gewählt, dass der Ablauf funktioniert. Ein Fußring unter dem Eimer lässt das Wasser unter ihm ablaufen. Die Bewegung ist aus den Gewichten berechnet, mit etwas Widerstand von Luft und Rolle.",
  values: { "open": "offen", "shut": "zu" },
  text: "Ein Verfahren, aus einem gleichmäßigen Wasserfall eine hin- und hergehende Bewegung zu gewinnen: Ein Ventil im Boden des Eimers öffnet sich, wenn es auf den Boden stößt, und entleert so den Eimer. Dieser wird durch die Wirkung eines Gegengewichts auf der anderen Seite der Rolle, an der er hängt, wieder gehoben."
});
