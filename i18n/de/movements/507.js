M507.tr(507, {
  title: "Umlaufrädergetriebe für sehr langsame Bewegung",
  lede: "Sieben Zahnräder sind so angeordnet, dass sich zwei fast gleiche Bewegungen aufheben. Was übrig bleibt, ist winzig. Der Arm oben muss sich 25.000 Mal drehen, um das große Zahnrad an der Seite nur ein einziges Mal zu drehen.",
  alt: "Eine senkrechte, feststehende Welle auf einem Sockel. Zwei Rohre drehen sich auf ihr, das eine im anderen, jedes mit einem kleinen Kegelrad weit unten und einem großen flachen Zahnrad weit oben. Ein großes Kegelrad auf einer Konsole rechts kämmt mit beiden kleinen Kegelrädern. Oben ragt ein Arm nach links und trägt zwei weitere, miteinander verbundene flache Zahnräder, die mit den beiden auf den Rohren kämmen.",
  parts: {
    arm: { name: "Arm", note: "Dreht sich frei oben auf der festen Welle und trägt das Zahnradpaar herum. Seine Geschwindigkeit stellt der Geschwindigkeitsregler ein." },
    pair: { name: "Zahnräder am Arm", note: "Zwei miteinander verbundene Zahnräder auf einem Stift am Ende des Arms. Jedes kämmt mit einem der beiden Zahnräder auf den Rohren." },
    long: { name: "Langes Rohr", note: "Dreht sich auf der festen Welle. Es hat das obere Zahnrad an seinem oberen Ende und das unterste kleine Kegelrad an seinem Fuß. Der dunkle Zapfen am Zahnrad zeigt, wie es kriecht." },
    short: { name: "Kurzes Rohr", note: "Dreht sich auf dem langen Rohr. Es hat das zweite Zahnrad und das obere kleine Kegelrad. Es kriecht in die entgegengesetzte Richtung wie das lange Rohr." },
    big: { name: "Großes Zahnrad", note: "Ein Kegelrad auf einer Konsole. Es kämmt mit beiden kleinen Kegelrädern, also müssen sich die beiden Rohre in entgegengesetzte Richtungen drehen. Achte auf den roten Zapfen nahe seinem Rand." }
  },
  controls: { fast: { label: "Zeit", options: { "1": "Echte Geschwindigkeit", "200": "200-mal schneller" } } },
  readouts: { a: "Arm", e: "Oberes Zahnrad", c: "Großes Zahnrad" },
  speed: { label: "Armgeschwindigkeit" },
  how: [
    "Der Arm wirbelt herum, und sein Zahnradpaar rollt um die beiden Zahnräder darunter. Diese beiden Zahnräder scheinen sich kaum zu bewegen. Das große Zahnrad an der Seite kämmt mit beiden Rohren, einem über seiner Mitte und einem darunter, also können sich die Rohre nur in entgegengesetzte Richtungen mit gleicher Geschwindigkeit drehen.",
    "Die beiden Zahnräder am Arm sind verbunden, also müssen sie sich zusammen drehen. Das obere Zahnradpaar hat 61 und 49 Zähne und das untere Paar 51 und 41. Diese beiden Verhältnisse sind fast gleich, aber nicht ganz. Um beide zu erfüllen, müssen die Rohre eine Umdrehung kriechen, während sich der Arm 2.500-mal dreht. Das große Zahnrad hat zehnmal so viele Zähne wie die kleinen Kegelräder, also dreht es sich noch zehnmal langsamer.",
    "Bei echter Geschwindigkeit siehst du das große Zahnrad nicht sich bewegen. Wähle 200-mal schneller. Der Arm wird zu einem Schleier, die beiden Zapfen an den Zahnrädern driften in entgegengesetzte Richtungen, und der rote Zapfen am großen Zahnrad kriecht nur."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, mit den Zähnezahlen, die er angibt. Mit diesen Zahlen wären die beiden Zahnradpaare nicht gleich weit voneinander entfernt, also hat das untere Paar etwas größere Zähne. Der Sockel, die Konsole, die Bunde und die Zapfen sind erfunden. Die schnelle Einstellung beschleunigt nur die Zeit; die Zahnräder bleiben gleich.",
  values: {},
  text: "Eine weitere Form des Umlaufrädergetriebes, entworfen, um eine sehr langsame Bewegung zu erzeugen. m ist eine feststehende Welle, auf der eine lange Hülse lose sitzt, an deren unterem Ende ein Rad D und an deren oberem Ende ein Rad E befestigt ist. Auf dieser langen Hülse sitzt eine kürzere, die an ihren Enden die Räder A und H trägt. Ein Rad C kämmt sowohl mit D als auch mit A, und ein das Getriebe tragender Arm m, n, der sich frei auf der Welle m, p dreht, trägt auf einem Bolzen bei n die vereinigten Räder F und G. Hat A 10 Zähne, C 100, D 10, E 61, F 49, G 41 und H 51, so kommen auf eine Umdrehung des Rades C 25.000 Umdrehungen des das Getriebe tragenden Arms m, n."
});
