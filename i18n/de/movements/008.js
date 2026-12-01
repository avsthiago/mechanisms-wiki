M507.tr(8, {
  title: "Stufenscheiben",
  lede: "Zwei Stufenscheiben sind durch einen Riemen verbunden. Legt man den Riemen auf ein anderes Stufenpaar, ändert sich die Drehzahl der unteren Welle. Eine Drehbank nutzt das, um bei großen, harten Arbeiten langsam zu drehen und bei kleinen schnell.",
  alt: "Zwei Stufenscheiben auf waagerechten Wellen, eine über der anderen, jede ein Stapel aus drei Stufen. Die Stapel zeigen in entgegengesetzte Richtungen. Ein flacher Riemen läuft zwischen einem zusammengehörigen Stufenpaar.",
  parts: {
    drive: { name: "Obere Scheibe", note: "Drei Stufen auf einer Welle, von einem Motor mit gleichmäßiger Drehzahl gedreht. Sie zieht den Riemen. Achte auf ihren dunklen Streifen." },
    driven: { name: "Untere Scheibe", note: "Drei Stufen, die in die andere Richtung zeigen, auf der Welle, die die Drehbank antreibt. Ihre Drehzahl hängt davon ab, auf welchen Stufen der Riemen liegt." },
    belt: { name: "Riemen", note: "Ein flacher Ring aus Leder. Er passt auf jedes Stufenpaar, ohne länger oder kürzer gemacht zu werden. Achte auf die rote Markierung, wie sie herumläuft." }
  },
  controls: { step: { label: "Riemen auf", options: { "2": "Langsam", "1": "Mittel", "0": "Schnell" } } },
  readouts: { in: "Oben", out: "Unten" },
  how: [
    "Die obere Scheibe dreht sich mit gleichmäßiger Drehzahl und zieht den Riemen mit. Der Riemen dreht die untere Scheibe. Jede Scheibe ist ein Stapel aus drei Stufen. Die Stapel zeigen in entgegengesetzte Richtungen, deshalb liegt einer großen Stufe immer eine kleine gegenüber.",
    "Der Riemen legt auf beiden Scheiben dieselbe Strecke zurück. Eine kleine Stufe muss sich also öfter drehen als eine große. Bei Schnell läuft der Riemen von einer großen Stufe oben zu einer kleinen unten, und die untere Scheibe dreht sich schneller. Bei Langsam ist es umgekehrt.",
    "Ein Riemen muss auf jedes Stufenpaar passen. Groß plus klein reicht nicht ganz: Unterscheiden sich die beiden Stufen stark, braucht der Riemen etwas mehr Länge. Deshalb sind die kleinen Stufen etwas kleiner gemacht. Probiere Langsam, Mittel und Schnell aus. Derselbe Riemen passt auf jedes Paar, ohne locker zu werden."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Die Größen, die Zahl der Stufen und der Rahmen sind erfunden. Brown sagt nicht, welche Scheibe antreibt; hier ist es die obere. Die unteren Stufen wurden aus der genauen Länge eines offenen Riemens berechnet, deshalb passt derselbe Riemen auf alle drei Paare. In einer echten Werkstatt wird der Riemen von Hand umgelegt, während die Maschine steht. Hier gleitet er im Lauf hinüber, damit du ihm folgen kannst.",
  text: "Stufenscheiben für Drehbänke und andere Werkzeugmaschinen, um die Drehzahl je nach der bearbeiteten Arbeit zu ändern."
});
