M507.tr(459, {
  title: "Windbetriebener Brunnenheber",
  lede: "Ein Windrad dreht eine Schraube, die zwischen zwei Zahnrädern hängt. Die Schraube treibt jeweils ein Rad an, so wird ein Eimer hochgewunden, während der andere hinabgeht. Jeder Eimer, der oben ankommt, stößt einen Hebel an, der die Schraube zum anderen Rad hinüberschwenkt und die Eimer in die Gegenrichtung schickt.",
  alt: "Ein flaches Windrad oben auf einer stehenden Welle. Weiter unten trägt die Welle eine Schraube, die zwischen zwei Rädern mit Zapfen am Umfang hängt. Hinter jedem Rad läuft ein Seil über eine Rolle und hält an jedem Ende einen Eimer, einen nahe oben neben einem Trog und einen unten im Brunnen. Unter der Schraube ist ein dreiarmiger Hebel unter einem kleinen gleitenden Block gelagert, der das untere Ende der Schraube hält.",
  parts: {
    wind: { name: "Windrad und Schraube", note: "Der Wind dreht das flache Rad oben, immer in dieselbe Richtung. Seine Welle trägt eine Schraube, auch Schnecke genannt. Ein loses Gelenk über der Schraube lässt ihr unteres Ende ein wenig nach links oder rechts schwingen." },
    wheel: { name: "Schneckenräder", note: "Zwei Räder mit Zapfen, eines auf jeder Seite der Schraube. Die Schraube drückt die Zapfen des Rades, an dem sie anliegt. Hinter jedem Rad ist eine Rolle befestigt. Achte auf die roten Markierungen." },
    bucket: { name: "Eimer und Seil", note: "Ein Seil läuft über beide Rollen, an jedem Ende ein Eimer. Geht ein Eimer nach oben, muss der andere nach unten." },
    tappet: { name: "Stößel", note: "Ein Hebel mit drei Armen. Ein aufsteigender Eimer hebt einen der Seitenarme. Der schwere obere Arm kippt dann zur anderen Seite und schiebt das Lager hinüber. Achte auf seinen roten Stift." },
    step: { name: "Gleitendes Lager", note: "Ein kleiner Block, der das untere Ende der Schraube hält. Er gleitet nach links oder rechts und nimmt die Schraube von einem Rad zum anderen mit." }
  },
  speed: { label: "Windrad", unit: "rpm" },
  readouts: { rpm: "Windrad", drive: "Schraube treibt", h: "Linker Eimer" },
  how: [
    "Sieh dir die Schraube zwischen den beiden orangen Rädern an. Sie lehnt sich an eines davon, und ihr Gewinde drückt die Zapfen dieses Rades nach unten. Das Rad dreht seine Rolle und wickelt das Seil auf. Ein Eimer kommt voll herauf, der andere geht leer hinunter.",
    "Oben bleibt der Eimer an einem Haken hängen, kippt und gießt in den Trog. Dabei hebt er auch einen Arm des gelben Hebels, des Stößels. Geht der schwere obere Arm des Stößels über die Senkrechte, fällt er zur anderen Seite um. Sein roter Stift schiebt das violette Lager hinüber, und die Schraube schwingt zum anderen Rad.",
    "Das Windrad ändert nie seine Richtung. Aber die Schraube drückt jetzt die Zapfen des anderen Rades nach unten, auf der anderen Seite des Seils, und das Seil läuft in die Gegenrichtung. Achte jedes Mal auf den Stößel, wenn ein Eimer ankommt. Mache dann mit dem Geschwindigkeitsregler den Wind stärker und sieh, dass die Eimer früher wechseln."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt weder den Brunnen noch, wie der Eimer kippt, noch wie der Stößel seinen Schwung beendet, wenn die Schraube losgelassen hat. Hier kippt ein Haken an jedem Trog den Eimer, der obere Arm des Stößels ist schwer und fällt durch sein eigenes Gewicht um, und sein Stift hat im Lager etwas Spiel. Die Schraube stößt ein Rad auch ein wenig an, wenn sie zwischen zwei Zapfen gleitet. Der Brunnen, die Tröge, die Rückwand, die Zahl der Zapfen und alle Größen sind erfunden.",
  values: { "left": "links", "right": "rechts", "none": "keins" },
  text: "Hin- und hergehender Heber für Brunnen. Der obere Teil stellt ein waagerechtes Windrad auf einer Welle dar, die ein spiralförmiges Gewinde trägt. Die Kupplung des Gewindes erlaubt eine kleine Schwingung, damit es jeweils nur auf ein Schneckenrad wirkt. Hinter den Schneckenrädern sind Rollen, über die das Seil läuft, das an jedem Ende einen Eimer trägt. In der Mitte ist ein schwingender Stößel, gegen den der Eimer beim Aufsteigen stößt und der mittels eines Arms im Lager, in dem Spirale und Welle gehalten werden, die Spirale von einem Rad zum anderen verschiebt, so dass der Eimer, der sein Wasser abgegeben hat, gesenkt und der andere gehoben wird."
});
