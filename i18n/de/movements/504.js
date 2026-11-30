M507.tr(504, {
  title: "Fergusons Paradoxon",
  lede: "Drei dünne Zahnräder sitzen auf einem Stift und werden vom selben dicken Zahnrad angetrieben. Während der Arm sie herumträgt, kriecht eines vorwärts, eines rückwärts, und eines dreht sich überhaupt nicht. Es sieht unmöglich aus, deshalb heißt es Paradoxon.",
  alt: "Von der Seite gesehen: ein niedriger Sockel mit einem festen Zahnrad oben. Ein flacher Arm ragt vom Sockel nach rechts. Auf dem Arm steht ein dickes Zahnrad neben dem festen Zahnrad, und dahinter drei dünne Zahnräder, auf einem Stift gestapelt.",
  parts: {
    arm: { name: "Arm", note: "Dreht sich um das obere Ende des Sockels und trägt zwei senkrechte Stifte. Seine Geschwindigkeit stellt der Geschwindigkeitsregler ein." },
    fixed: { name: "Festes Zahnrad", note: "Am Sockel befestigt. Es dreht sich nie." },
    thick: { name: "Dickes Zahnrad", note: "Rollt auf dem festen Zahnrad ab, während der Arm es herumträgt. Es ist dick genug, um alle drei dünnen Zahnräder gleichzeitig anzutreiben." },
    top: { name: "Oberes Zahnrad", note: "Hat einen Zahn mehr als das feste Zahnrad. Achte darauf, wie sein roter Zahn langsam in dieselbe Richtung kriecht wie der Arm." },
    mid: { name: "Mittleres Zahnrad", note: "Hat gleich viele Zähne wie das feste Zahnrad. Sein roter Zahn zeigt immer in dieselbe Richtung, wie eine Kompassnadel." },
    low: { name: "Unteres Zahnrad", note: "Hat einen Zahn weniger als das feste Zahnrad. Sein roter Zahn kriecht langsam rückwärts." }
  },
  readouts: { e: "Oberes Zahnrad", f: "Mittleres Zahnrad", g: "Unteres Zahnrad" },
  speed: { label: "Armgeschwindigkeit" },
  how: [
    "Der Arm schwingt um den Sockel. Das dicke Zahnrad rollt auf dem festen Zahnrad ab, also dreht es sich auf seinem Stift. Es gibt diese Drehung an die drei dünnen Zahnräder weiter und dreht sie auf ihrem Stift rückwärts, während der Arm sie vorwärts trägt.",
    "Das feste Zahnrad hat 20 Zähne. Das mittlere hat ebenfalls 20, also hebt seine Drehung rückwärts die Vorwärtsdrehung des Arms genau auf. Sein roter Zahn zeigt immer in dieselbe Richtung. Das obere Zahnrad hat 21 Zähne, also dreht es sich etwas zu langsam zurück und kriecht am Ende vorwärts. Das untere hat 19, dreht sich etwas zu schnell zurück und kriecht rückwärts.",
    "Die drei roten Zähne stehen am Anfang fast in einer Linie. Lass den Arm ein paar Mal herumlaufen und achte darauf, wie sie auseinanderdriften. Das obere Zahnrad braucht 21 Umdrehungen des Arms, um einmal herumzukommen, und das untere braucht 19, um einmal in die andere Richtung herumzukommen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut, mit den Zähnezahlen, die er angibt. Die drei dünnen Zahnräder sind alle gleich groß, also sind ihre Zähne in der Größe ganz leicht verschieden. Das echte Spielzeug wurde genauso gebaut. Die Zähnezahl des dicken Zahnrads, die roten Zähne und Streifen und die Größen sind erfunden.",
  values: {},
  text: "„Fergusons mechanisches Paradoxon“, entworfen, um eine merkwürdige Eigenschaft des Umlaufrädergetriebes zu zeigen. Das Rad A ist auf einem feststehenden Bolzen befestigt, um den der Arm C, D umläuft. In diesem Arm sind zwei Stifte M, N, auf deren einem ein dickes Rad B lose sitzt, das mit A kämmt, und auf dem anderen drei lose Räder E, F, G, die alle mit B kämmen. Wird der Arm C, D auf dem Bolzen herumgedreht, so wird den drei Rädern E, F, G auf ihrer gemeinsamen Achse, nämlich dem Stift N, Bewegung erteilt; die drei bilden mit dem Zwischenrad B und dem Rad A drei verschiedene Umlaufrädergetriebe. Angenommen, A habe zwanzig Zähne, F zwanzig, E einundzwanzig und G neunzehn; wenn der Arm E, C, D herumgedreht wird, scheint sich F nicht um seine Achse zu drehen, da jeder Punkt an seinem Umfang stets in eine Richtung zeigt, während sich E langsam in die eine und G in die andere Richtung zu drehen scheint, was, ein scheinbares Paradoxon, der Vorrichtung ihren Namen gab."
});
