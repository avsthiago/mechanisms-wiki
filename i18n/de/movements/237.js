M507.tr(237, {
  title: "Kronensperrrad mit Sperrklinke",
  lede: "Ein Rad auf einer aufrechten Welle hat schräge Zähne, die rund um seinen Rand aufstehen, wie eine Krone. Ein Arm darüber schwingt hin und her und trägt eine Sperrklinke, die auf den Zähnen hängt. Jeder Ausschlag in die eine Richtung schiebt das Rad um einige Zähne weiter, und beim Rückschwung gleitet die Sperrklinke über sie hinweg.",
  alt: "Eine breite runde Trommel auf einer aufrechten Welle, von oben und vorn gesehen. Schräge Zähne stehen rund um ihren Rand auf. Ein dünner Arm liegt quer darüber und dreht sich auf dem oberen Ende der Welle. Nahe dem Rand hängt eine kleine Platte am Arm und liegt zwischen zwei Zähnen.",
  parts: {
    wheel: { name: "Kronenrad", note: "Eine Trommel mit schrägen Zähnen, die rund um ihren Rand aufstehen. Sie dreht sich auf ihrer aufrechten Welle. Achte auf den roten Streifen auf ihrer Oberseite." },
    arm: { name: "Schwingarm", note: "Ein dünner Stab, der sich oben auf der Welle dreht. Er schwingt hin und her und trägt die Sperrklinke." },
    pawl: { name: "Sperrklinke", note: "Eine kleine Platte, die am Arm hängt. In die eine Richtung schiebt sie einen Zahn, in die andere hebt sie sich über die Zähne. Sieh ihr zu." },
    shaft: { name: "Welle", note: "Die aufrechte Welle, an der das Rad befestigt ist. Sie steht unten in einem festen Lager." }
  },
  controls: { swing: { label: "Ausschlag des Arms", unit: "°", presets: { "10": "Winzig", "30": "Mittel", "50": "Weit" } } },
  readouts: { arm: "Arm", wheel: "Rad", teeth: "Weitergedreht" },
  speed: { label: "Schwingungen", unit: " pro Minute" },
  how: [
    "Der Arm liegt quer über dem Rad und schwingt um die Welle hin und her. Eine kleine Platte, die Sperrklinke, hängt an ihm und ruht in der Lücke zwischen zwei Zähnen.",
    "Schwingt der Arm in die eine Richtung, drückt die Sperrklinke auf die steile Seite eines Zahns und trägt das Rad herum. Schwingt er zurück, trifft die Sperrklinke auf die Schräge des nächsten Zahns. Sie fährt hinauf, gleitet über die Kuppe und fällt in die nächste Lücke. Das Rad bleibt, wo es ist. So dreht sich das Rad immer nur in eine Richtung.",
    "Probiere den winzigen Ausschlag. Die Sperrklinke hebt und senkt sich in derselben Lücke, und das Rad bewegt sich nicht. Probiere dann Mittel und Weit und zähle, um wie viele Zähne sich das Rad bei jedem Ausschlag weiterbewegt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die Sperrklinke als gebogene Platte, die am Arm befestigt ist. Hier ist sie eine flache Platte, am Arm angelenkt, damit sie sich über die Zähne heben kann. Ihr eigenes Gewicht hält sie unten. Die Trommel, das Lager, der Sockel, die Größen und die Zähnezahl sind erfunden. Etwas Reibung im Lager hindert das Rad am Zurückrutschen.",
  values: { " tooth": " Zahn", " teeth": " Zähne" },
  text: "Eine hin und her gehende Drehbewegung des oberen Arms lässt die daran befestigte Sperrklinke eine aussetzende Drehbewegung des Kronensperrrads oder Lumpenrads erzeugen."
});
