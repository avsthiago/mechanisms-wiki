M507.tr(467, {
  title: "Hydraulische Winde",
  lede: "Eine Winde, die schwere Lasten mit Wasser hebt. Der Presskolben in der Mitte steht still, und der Zylinder gleitet darüber nach oben und trägt eine Klaue. Eine kleine Handpumpe drückt Wasser in den Zylinder über dem Presskolben, und eine Schraube lässt es wieder ab.",
  alt: "Eine Winde, in der Mitte aufgeschnitten. Ein hohler Kastensockel enthält Wasser. Darauf steht ein dicker Presskolben, und darüber gleitet ein Zylinder mit einer Schale oben und einer Hakenklaue an der Seite. Links bewegt ein kurzer Handhebel eine kleine Pumpe auf dem Sockel.",
  parts: {
    pump: { name: "Pumpenhebel und Tauchkolben", note: "Wippt man den Hebel, bewegt sich ein kleiner Tauchkolben auf und ab. Jeder Hub nach unten schickt ein wenig Wasser in die Winde." },
    cyl: { name: "Zylinder und Klaue", note: "Er gleitet über dem Presskolben nach oben. Die Last sitzt auf der Schale oben oder auf der Klaue an der Seite." },
    ram: { name: "Presskolben und Sockel", note: "Der Presskolben steht still auf dem hohlen Sockel. Ein Rohr in seiner Mitte führt das Wasser in den Raum darüber." },
    screw: { name: "Ablassschraube", note: "Eine Schraube unten mit einem Flügelkopf. Achte darauf, wie sie sich beim Absenken der Last dreht: Sie öffnet ein Loch, damit das Wasser in den Sockel zurückläuft." }
  },
  speed: { label: "Pumpen", unit: " Hübe/min" },
  controls: { vo: { label: "Ablassschraube geöffnet", presets: { "1": "Einen Spalt", "2": "Ein wenig", "5": "Weit" } } },
  closed: "Winde",
  readouts: { lf: "Hub", nk: "Hübe" },
  how: [
    "Sieh zu, wie der Hebel links auf und ab wippt. Sein Tauchkolben saugt Wasser aus dem Sockel und drückt es durch das Rohr in der Mitte des Presskolbens hinauf. Das Wasser füllt den Raum zwischen der Oberseite des Presskolbens und der Oberseite des Zylinders und schiebt den Zylinder nach oben.",
    "Der Tauchkolben ist dünn und der Presskolben dick, jeder Hub hebt den Zylinder also nur ein winziges Stück. Das macht die Winde stark. Der kleine Druck auf den Tauchkolben verteilt sich auf die viel größere Oberseite des Presskolbens, der Zylinder wird also viele Male stärker nach oben gedrückt.",
    "Ist der Zylinder hoch, wird die Schraube unten gedreht, und das Wasser läuft in den Sockel zurück. Probiere einen Spalt aus, dann ganz weit, und vergleiche, wie sanft die Last herunterkommt. Wähle Geschlossen, um die Winde so zu sehen, wie sie von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Es ist in der Mitte aufgeschnitten, und das Wasser ist hellblau gezeigt, mit bewegten Punkten dort, wo es fließt. Wie die Pumpe auf dem Sockel sitzt, der Pfosten für den Hebel und die Rohre im Sockel sind erfunden. Browns Zeichnung zeigt auch einen langen Griff an der Seite des Zylinders; hier gilt er als Tragegriff der Winde. Die Pumpenventile fehlen. Alle Größen sind erfunden, und der Zylinder steigt um das Volumen des hineingedrückten Wassers, ohne Lecks.",
  values: { " cm": " cm", "Letting down": "Wird abgelassen" },
  text: "Robertsons hydraulische Winde. Bei dieser steht der Presskolben fest auf einem hohlen Sockel, und der Zylinder mit der angebrachten Klaue gleitet darauf. Die Pumpe nimmt das Wasser aus dem hohlen Sockel und drückt es durch ein Rohr im Presskolben in den Zylinder und hebt diesen so. Am unteren Ende des Rohrs ist ein Ventil, das mit einer Daumenschraube bedient wird, um das Wasser zurückzulassen und die Last so allmählich zu senken, wie man es wünscht."
});
