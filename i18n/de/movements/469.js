M507.tr(469, {
  title: "Drehbewegung aus warmem Wasser",
  lede: "Eine alte französische Idee, aus warmem Wasser eine Drehbewegung zu gewinnen. Eine Schraube im kalten Tank drückt Luft durch ein Rohr hinab, und die Blasen steigen unter einem Rad im warmen Tank auf und drehen es. Das Rad dreht die Schraube, und weil warme Luft mehr Platz braucht als kalte, soll es so immer weiterlaufen.",
  alt: "Zwei Wassertanks nebeneinander. Im linken Tank führt eine schräge Schraube in einem Rohr zu einer Glocke hinab. Ein Rohr geht von der Glocke über beide Tanks und unter ein Schaufelrad im rechten Tank hinab. Zahnräder verbinden das Rad mit dem oberen Ende der Schraube.",
  parts: {
    wheel: { name: "Luftrad", note: "Es steht im warmen Tank. Blasen, die aus dem Rohr aufsteigen, werden auf einer Seite unter seinen Schaufeln aufgefangen und heben diese Seite. Achte darauf, wie die rote Schaufel herumläuft." },
    screw: { name: "Schraube", note: "Ein spiralförmiges Blatt, das sich in einem festen Rohr im kalten Tank dreht. So gedreht, trägt es Luftpakete zur Glocke unten hinab." },
    gears: { name: "Zahnräder und Wellen", note: "Ein Zahnkranz am Rad treibt ein kleines Zahnrad an. Seine Welle dreht die Schraube über zwei Kegelräder oben." },
    pipe: { name: "Glocke, Rohr und Leitung", note: "Die Luft sammelt sich in der Glocke, steigt durch die Leitung, quert hinüber und kommt unter dem Rad heraus." },
    mark: { name: "Rote Schaufel", note: "Eine Schaufel des Rades, der du folgen kannst, wenn es sich dreht." }
  },
  controls: { tw: { label: "Warmer Tank", presets: { "15": "Wie der kalte", "60": "Warm", "95": "Fast kochend" } } },
  readouts: { w: "Rad", g: "Luft wächst" },
  closed: "Rohr",
  how: [
    "Folge den weißen Blasen. Die Schraube im kalten Tank drückt Luftpakete in die Glocke hinab. Die Luft steigt durch die Leitung, quert hinüber und perlt unter dem Rad im warmen Tank heraus. Sie wird links unter den Schaufeln aufgefangen und hebt diese Seite, so dreht sich das Rad. Das Rad treibt die Schraube über die Zahnräder an.",
    "Warum könnte es weiterlaufen? Luft dehnt sich aus, wenn sie warm wird. Die Schraube drückt kalte Luft hinab, aber das Rad wird von derselben Luft gehoben, nachdem sie sich erwärmt und ausgedehnt hat. Größere Blasen heben stärker, das Rad bekommt also etwas mehr zurück, als es aufwendet. Das ist in Wahrheit eine Wärmekraftmaschine wie eine Dampfmaschine, und sie läuft nur, solange ein Tank wärmer bleibt als der andere. Brown weist darauf hin, dass niemand sagt, wie man das erreicht. Reibung in den Teilen frisst den größten Teil des kleinen Gewinns.",
    "Probiere einen fast kochenden Tank aus, dann mache ihn gleich wie den kalten. Ohne Wärmeunterschied dehnt sich die Luft nicht aus, und das Rad wird langsamer, bis es stehen bleibt. Wähle Geschlossen, um Rohr und Glocke so zu sehen, wie sie von außen aussehen."
  ],
  note: "Dieses Modell ist nach Browns Beschreibung und Zeichnung nachgebaut. Die Stützen für die Wellen, die Füße der Glocke, die Form der Schaufeln und alle Größen sind erfunden. Die Maschine ist gezeichnet, wie Brown sie zeigt; die Geschwindigkeit, auf die sie sich einpendelt, ist nicht aus echten Kräften berechnet. Hier läuft sie einfach schneller, je mehr die warme Luft wächst, nachdem ein erfundener Anteil für Reibung abgezogen ist, und bleibt stehen, wenn es zu wenig ist. Ist sie stehen geblieben und der Tank wird wieder warm gemacht, gibt das Modell der Schraube eine Drehung von Hand, um sie anzuwerfen, wie Brown sagt, dass sie angeworfen werden muss.",
  values: { " rpm": " U/min" },
  text: "Französische Erfindung, um aus den verschiedenen Temperaturen zweier Wasserkörper eine Drehbewegung zu gewinnen. Zwei Zisternen enthalten Wasser: das links hat natürliche Temperatur, das rechts eine höhere. Rechts steht ein Wasserrad, das mit einer archimedischen Schraube links gekoppelt ist. Von der Spirale der Schraube geht ein Rohr hinüber und führt zur Unterseite des Rades. Die Maschine wird angeworfen, indem man die Schraube entgegengesetzt zu der Richtung dreht, in der sie Wasser hebt, wodurch Luft hinabgedrückt wird, die im Rohr aufsteigt, hinüberquert und hinabsteigt und dem Rad Bewegung gibt; und weil sich ihr Volumen mit der Temperaturänderung vergrößert, soll sie die Maschine in Gang halten. Wir erfahren nicht, wie der Temperaturunterschied aufrechterhalten werden soll."
});
