M507.tr(395, {
  title: "Vierwegehahn",
  lede: "Ein runder Küken dreht sich in einem Gehäuse mit vier Rohren. Zwei gebogene Kanäle im Küken verbinden die Rohre paarweise. Eine Vierteldrehung wechselt die Paare, und der Dampf geht zum anderen Ende des Zylinders.",
  alt: "Ein Schnitt durch ein rundes Küken in einem quadratischen Gehäuse. Vier Rohre verlassen das Gehäuse oben, unten, links und rechts. Zwei gebogene Kanäle im Küken verbinden benachbarte Rohre, und sie sind farbig, damit man den einströmenden Dampf und den abströmenden Abdampf sieht.",
  parts: {
    plug: { name: "Küken", note: "Das runde Teil, das sich dreht. Der rote Punkt zeigt, wie weit es sich gedreht hat. Die zwei gebogenen Kanäle sind durch es hindurch geschnitten." },
    steam: { name: "Frischdampf", note: "Kommt im oberen Rohr herein, läuft durch einen Kanal im Küken und hinaus zu einem Ende des Zylinders." },
    exhaust: { name: "Abdampf", note: "Kommt vom anderen Ende des Zylinders zurück, läuft durch den anderen Kanal und verlässt das Gehäuse im unteren Rohr." }
  },
  controls: { pos: { label: "Stellung des Kükens", options: { "1": "Dampf nach links", "2": "Dampf nach rechts" } } },
  closed: "Gehäuse",
  readouts: { in: "Dampf geht zu", out: "Abdampf von" },
  how: [
    "Der Dampf kommt im oberen Rohr herein. Das linke und das rechte Rohr führen zu den zwei Enden eines Dampfzylinders. Das untere Rohr lässt den verbrauchten Dampf entweichen. Das Küken hat zwei gebogene Kanäle. Jeder verbindet zwei Rohre, die nebeneinander liegen.",
    "In der ersten Stellung verbindet ein Kanal das obere Rohr mit dem linken Rohr. Frischer Dampf schiebt den Kolben von links. Der andere Kanal verbindet das rechte Rohr mit dem unteren Rohr, so wird der Dampf auf der rechten Seite hinausgedrückt.",
    "Drehst du das Küken eine Vierteldrehung, wandern die Kanäle zum nächsten Rohrpaar. Nun geht der frische Dampf zum rechten Ende, und das linke Ende bläst ab. Wähle jede Stellung und achte auf die Farben. Wähle Geschlossen, um den Hahn von außen zu sehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, die die beiden Stellungen nebeneinander zeigt. Hier dreht sich ein Küken zwischen ihnen. Das Gehäuse, seine Rückplatte und die Länge der Rohre sind erfunden. Küken und Gehäuse sind aufgeschnitten, damit du die Kanäle siehst. Der Zylinder, zu dem die Rohre führen, ist nicht gezeichnet. In Wirklichkeit wird das Küken mit einem Handhebel gedreht, der weggelassen ist.",
  values: { "Left end": "Linkes Ende", "Right end": "Rechtes Ende", "Shut": "Geschlossen" },
  text: "Vierwegehahn, der vor vielen Jahren an Dampfmaschinen verwendet wurde, um Dampf in den Zylinder einzulassen und abzulassen. Die zwei dargestellten Stellungen entstehen durch eine Vierteldrehung des Kükens. Angenommen, der Dampf tritt oben ein, so erfolgt in der oberen Abbildung der Auslass vom rechten Ende des Zylinders und in der unteren Abbildung vom linken Ende, wobei der Dampf natürlich durch die entgegengesetzte Öffnung eintritt."
});
