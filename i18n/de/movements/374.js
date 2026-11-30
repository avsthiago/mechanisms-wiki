M507.tr(374, {
  title: "Tretschemel, Riemen und Exzenter",
  lede: "Ein Fußtritt, Tretschemel genannt, wippt auf und ab. Ein Riemen verbindet ihn mit einer außermittig sitzenden Scheibe, einem Exzenter, auf einer Welle. Die Welle dreht sich rundherum. Ein schweres Rad auf der Welle hält sie über die toten Punkte hinweg in Gang.",
  alt: "Ein langer spitz zulaufender Tretschemel dreht sich an seinem rechten Ende. Eine kleine Rolle darauf ist durch einen Endlosriemen mit einer großen Scheibe verbunden, die außermittig auf einer Welle darüber sitzt. Ein gepunkteter Kreis zeigt, wo die Scheibe eine halbe Umdrehung später ist. Ein schweres Schwungrad sitzt hinter der Scheibe.",
  parts: {
    shaft: { name: "Welle und Schwungrad", note: "Die Welle dreht sich rundherum. Das schwere Schwungrad darauf trägt die Drehung über die Punkte hinweg, an denen der Tretschemel keinen Zug hat." },
    ecc: { name: "Exzenter", note: "Eine große Scheibe, außermittig auf der Welle befestigt. Der rote Streifen zeigt, wie sie sich dreht. Der gepunktete Kreis ist, wo die Scheibe eine halbe Umdrehung später sein wird." },
    band: { name: "Endlosriemen", note: "Eine geschlossene Schlaufe um die Scheibe und die Rolle. Er ist immer straff, daher immer gleich lang." },
    treadle: { name: "Tretschemel", note: "Der Fußtritt. Er schwingt um einen Stift an seinem rechten Ende." },
    roller: { name: "Rolle", note: "Ein kleines Rad am Tretschemel, das das untere Ende des Riemens hält." }
  },
  controls: { throw: { label: "Wie weit die Scheibe außermittig sitzt", presets: { "15": "Wenig", "33": "Wie gezeichnet", "50": "Viel" } } },
  speed: { label: "Wellentempo" },
  readouts: { a: "Tretschemel", y: "Fußende" },
  how: [
    "Schau auf die große Scheibe. Sie sitzt abseits ihrer Mitte auf der Welle, also läuft die Mitte der Scheibe im Kreis, wenn sich die Welle dreht. Der gepunktete Kreis zeigt die Scheibe eine halbe Umdrehung später.",
    "Der Riemen ist eine geschlossene Schlaufe fester Länge. Er bleibt straff um die Scheibe und die Rolle. Schwingt die Scheibe nach oben, wird die Rolle hochgezogen. Schwingt die Scheibe nach unten, wird die Rolle hinuntergedrückt. Darum wippt der Tretschemel.",
    "In einer echten Werkstatt geht es andersherum: Ein Fuß drückt den Tretschemel, und der Riemen dreht die Welle. Wo Tretschemel und Riemen in einer Linie liegen, hat der Druck keine Drehwirkung, also läuft das Schwungrad weiter. Probiere einen kleinen Versatz aus, dann einen großen, und schau, wie weit der Tretschemel schwingt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Hier wird die Welle gedreht und der Tretschemel folgt, was dieselbe Bewegung ergibt wie ein tretender Fuß. Das Schwungrad, die Stützen und die Größen sind erfunden. Der Riemen ist straff gezeigt und rutscht nicht.",
  values: {},
  text: "Drehbewegung einer Welle durch einen Tretschemel mittels eines Endlosbandes, das von einer Rolle am Tretschemel zu einem Exzenter auf der Welle läuft."
});
