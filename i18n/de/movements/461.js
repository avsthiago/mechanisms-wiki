M507.tr(461, {
  title: "Schwingende Rinnen",
  lede: "Ein Rahmen aus Rohren hängt wie ein Pendel, sein Fuß steht im Wasser. Bei jedem Schwung läuft das Wasser darin eine Stufe höher. Nach ein paar Schwüngen fließt es oben hinaus, ohne Pumpe und ohne Rad.",
  alt: "Sechs waagerechte Rohre übereinander, jedes mit einem Kasten am rechten Ende. Lange schräge Rohre kreuzen dahinter und verbinden die Kästen zu zwei Zickzackwegen. Die untersten Enden tauchen in ein Becken, und oben links fließt Wasser aus einem Ausguss.",
  parts: {
    pipe: { name: "Rohre", note: "Sechs waagerechte und sechs schräge Rohre, zu zwei Zickzackwegen verbunden. Sie sind aufgeschnitten gezeichnet, damit du das Wasser darin siehst." },
    box: { name: "Kästen", note: "An jeder Ecke des Zickzacks sitzt ein Kasten. Das Wasser wartet hier, bis das nächste Rohr bergab kippt." },
    flap: { name: "Klappenventile", note: "Eine kleine Tür am Eingang jedes Kastens. Das Wasser drückt sie auf, um hineinzukommen. Dann fällt sie zu, das Wasser kann also nicht zurücklaufen. Achte darauf, wie sie öffnen." },
    scoop: { name: "Schöpfer", note: "Offene Becher an den beiden unteren Enden. Jeder taucht in das Becken, füllt sich und hebt sich beim Schwung heraus." },
    bar: { name: "Pendelstange", note: "Die Stange, die alle Rohre trägt. Sie hängt an einem Stift und schwingt von Seite zu Seite." }
  },
  controls: { swing: { label: "Größe des Schwungs", presets: { "14": "Zu klein", "26": "Genug", "32": "Groß" } } },
  speed: { label: "Schwünge", unit: " pro Minute" },
  readouts: { tilt: "Neigung", out: "Gehobenes Wasser" },
  how: [
    "Die Rohre bilden zwei Zickzackwege, die vom Becken nach oben führen. Hängt der Rahmen still, steigt jedes Rohr bergauf an, und das Wasser darin bleibt, wo es ist.",
    "Schwingt der Rahmen in eine Richtung, kippen die waagerechten Rohre nach links ab. Das Wasser läuft darin in die linken Kästen. Schwingt er zurück, fallen stattdessen die schrägen Rohre bergab, und das Wasser läuft weiter in die rechten Kästen. Eine Klappe in jedem Kasten hindert es am Zurücklaufen. So hebt jeder volle Schwung das Wasser um zwei Rohre höher.",
    "Probiere Zu klein aus. Die Rohre kippen nie über die Waagerechte hinaus, also steigt kein Wasser. Probiere dann Groß und sieh, wie die Klappen öffnen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt den Rahmen am einen Ende seines Schwungs, und das Modell beginnt genauso. Der Stift, an dem er hängt, der Ständer, die zwei Auffangschalen, das Becken und die Größe des Schwungs sind erfunden. Eine Hand müsste den Rahmen anstoßen, damit er weiterschwingt, und das ist nicht gezeigt. Die Rohre und Kästen sind vorn aufgeschnitten, und das Wasser ist als Punkte gezeichnet.",
  values: { " L": " L" },
  text: "Pendel oder schwingende Rinnen zum Heben von Wasser durch ihre Pendelbewegungen. Die Enden unten sind Schöpfer, die oben offene Rohre; die Zwischenwinkel sind mit Kästen (und Klappenventil) gebildet, jeder mit zwei Rohrästen verbunden."
});
