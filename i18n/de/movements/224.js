M507.tr(224, {
  title: "Verstellbare Riemenscheibe",
  lede: "Eine Riemenscheibe, die größer oder kleiner gemacht werden kann, ohne sie von der Welle zu nehmen. Ihr Rand ist in sechs Stücke auf verschiebbaren Armen geteilt. Dreht man ein kleines Zahnrad, schiebt es alle sechs Stücke gemeinsam nach außen oder zieht sie nach innen.",
  alt: "Ein Riemenscheibenrand, in sechs gebogene Stücke geteilt, jedes auf einem geraden Arm, der in einer Führung gleitet. In der Mitte hält ein Zahnrad mit sechs gebogenen Schlitzen je einen Bolzen von jedem Arm. Ein kleines Zahnrad oben greift in dieses Zahnrad.",
  parts: {
    frame: { name: "Scheibenkörper", note: "Er sitzt fest auf der Welle und dreht sich mit ihr. Seine sechs Speichen tragen die Führungen, in denen die Arme gleiten, und den Zapfen des kleinen Zahnrads." },
    wheel: { name: "Schlitzrad", note: "Ein Zahnrad, das sich lose auf der Welle dreht. Seine sechs gebogenen Schlitze halten die Bolzen der Arme." },
    pinion: { name: "Kleines Zahnrad", note: "Dreh es mit einem Schlüssel auf seinem Vierkant. Sieh zu, wie es das Schlitzrad dreht." },
    rim: { name: "Randstücke", note: "Sechs gebogene Stücke, die zusammen den Rand bilden, auf dem der Riemen läuft. Sie bewegen sich mit den Armen nach außen und innen." },
    arms: { name: "Arme", note: "Jeder Arm gleitet gerade in seiner Führung hinein und heraus. Ein dunkler Bolzen an seinem inneren Ende sitzt in einem der Schlitze." }
  },
  controls: { turn: { label: "Kleines Zahnrad drehen", presets: { "0": "Kleinste", "135": "Mitte", "270": "Größte" } } },
  readouts: { pin: "Kleines Zahnrad", size: "Größe" },
  how: [
    "Dreh das kleine Zahnrad, und es dreht das große Schlitzrad in die andere Richtung. Die Arme können sich nicht mit dem Rad drehen, weil jeder in einer geraden Führung gehalten wird. Sie können nur hinein- und herausgleiten.",
    "Jeder Schlitz biegt sich beim Herumgehen nach außen. Dreht sich das Rad, gleitet der Schlitz am Bolzen vorbei und drückt ihn weiter hinaus oder lässt ihn herein. Alle sechs Schlitze sind gleich, darum bewegen sich alle sechs Arme zusammen, und der Rand bleibt rund.",
    "Eine größere Scheibe bewegt den Riemen bei gleicher Drehzahl schneller. Probiere Kleinste aus, dann Größte, und sieh, wie sich die Lücken im Rand öffnen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Welle, ihr Lager, die Speichen hinter den Armen, die Größen und die Zähnezahlen sind erfunden. Brown sagt nicht, wie das kleine Zahnrad gedreht wird. Hier hat es ein Vierkantende für einen Schlüssel. Die Scheibe ist drehend gezeigt, damit man sieht, dass sich das Ganze zusammen herumdreht.",
  values: {},
  text: "Dies stellt eine verstellbare Riemenscheibe dar. Dreht man das Ritzel d nach rechts oder links, so wird dem Rad c eine ähnliche Bewegung mitgeteilt. Dieses schiebt mittels der darin eingeschnittenen gebogenen Schlitze die an den Armen der Scheibe befestigten Bolzen nach außen oder innen und vergrößert oder verkleinert so die Scheibe."
});
