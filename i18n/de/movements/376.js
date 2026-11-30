M507.tr(376, {
  title: "Tretrad mit Pferd",
  lede: "Ein Pferd läuft in einem großen Rad, wie ein Hamster in seinem Laufrad, kommt aber nie irgendwohin. Sein Gewicht dreht das Rad, und das Rad dreht eine Welle, die eine Maschine antreiben kann.",
  alt: "Ein großes Holzrad von vorn gesehen, mit einem Gitter aus Querstäben. Darin läuft ein Pferd auf der linken Seite den Boden hinauf, während sich das Rad unter seinen Füßen dreht. Eine Welle führt von der Mitte des Rades zu einem Zahnrad hinten.",
  parts: {
    horse: { name: "Pferd", note: "Es läuft auf einer Seite des Rades den Boden hinauf. Sein Gewicht dreht das Rad." },
    wheel: { name: "Tretrad", note: "Eine Trommel mit einem Holzboden innen. Am roten Streifen auf dem Boden siehst du, wie schnell es sich dreht." },
    shaft: { name: "Welle", note: "Dreht sich mit dem Rad. Das Zahnrad an ihrem Ende kann eine Pumpe, eine Mühle oder eine Säge antreiben." }
  },
  controls: { pos: { label: "Wo das Pferd steht", presets: { "15": "Unten", "40": "Halb oben", "60": "Hoch oben" } } },
  speed: { label: "Radtempo" },
  readouts: { w: "Rad", v: "Schritttempo", t: "Drehkraft" },
  how: [
    "Das Pferd läuft auf der linken Seite des Rades den schrägen Boden hinauf. Jeder Schritt schiebt den Boden nach hinten und unten, also dreht sich das Rad, und das Pferd bleibt etwa am selben Ort. Schau, wie der rote Streifen auf dem Boden herumläuft.",
    "Die Drehkraft kommt vom Gewicht des Pferdes. Ganz unten im Rad drückt das Gewicht gerade nach unten und dreht nichts. Je höher an der Seite das Pferd steht, desto mehr zieht das Gewicht seitwärts, und desto stärker dreht sich das Rad. Das Rad dreht sich so schnell, wie das Pferd läuft.",
    "Stell das Pferd tief, dann halb hinauf, dann hoch, und schau, wie sich die Drehkraft ändert. Erhöhe dann das Radtempo und sieh, wie die Beine des Pferdes mithalten."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur das Rad, seine Stäbe und das Pferd. Die Bodenbretter, die Randbolzen, die Welle, ihre zwei Lager, das Zahnrad und der Sockel sind erfunden. Das Pferd ist eine einfache blockige Form, und seine Größe, sein Gewicht und sein Schritttempo sind ebenfalls erfunden. Das Pferd bleibt immer an dem Ort, den du wählst, und läuft gleichmäßig.",
  values: {},
  text: "Tretrad-Pferdekraft, gedreht durch das Gewicht eines Tieres, das versucht, an einer Seite seines Inneren hinaufzulaufen; wurde von Pferden zum Antrieb der Schaufelräder von Fährschiffen und für andere Zwecke benutzt. Der Bratspießhund wurde in alter Zeit ebenfalls in einem solchen Rad verwendet, um Fleisch zu drehen, während es an einem Spieß briet."
});
