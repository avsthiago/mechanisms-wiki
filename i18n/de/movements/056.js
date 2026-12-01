M507.tr(56, {
  title: "Hebel, der ein Drehbankrad ein- und ausrückt",
  lede: "Eine Drehbank kann ihr Werkstück schnell oder langsam drehen. Ein Hebel schiebt ein großes Zahnrad in ein kleines hinein, für langsames, kräftiges Drehen. Zieh den Hebel nach unten, und das große Zahnrad gleitet wieder aus dem Weg.",
  alt: "Das Ende eines Drehbankspindelstocks. Eine Stufenscheibe rechts trägt ein kleines Zahnrad. Ein großes Zahnrad links greift in es. Davor hält ein aufrechter Hebel mit einem gebogenen Schlitz die Welle des großen Zahnrads.",
  parts: {
    drive: { name: "Kleines Zahnrad", note: "Es ist an der Welle der Stufenscheibe befestigt, deshalb dreht es sich die ganze Zeit. Sein roter Streifen zeigt, dass es sich dreht." },
    pulley: { name: "Stufenscheibe", note: "Eine gestufte Scheibe, die von einem Riemen gedreht wird, der hier weggelassen ist. Wenn man den Riemen auf eine andere Stufe legt, ändert sich die Geschwindigkeit." },
    driven: { name: "Großes Zahnrad", note: "Es dreht sich auf einer kurzen Welle, die in einem gleitenden Block gehalten wird. Achte auf den roten Streifen: Es wird nur angetrieben, solange seine Zähne das kleine Zahnrad berühren." },
    lever: { name: "Hebel", note: "Er schwingt auf einem Stift im Rahmen. Der gebogene Schlitz an seinem unteren Ende hält die Welle des großen Zahnrads." }
  },
  controls: { lever: { label: "Hebel", options: { up: "Oben, eingerückt", down: "Unten, ausgerückt" } } },
  readouts: { pul: "Scheibe", big: "Großes Zahnrad" },
  how: [
    "Der Riemen hält die Scheibe und das kleine Zahnrad in Drehung. Wenn der Hebel oben ist, wird das große Zahnrad gegen das kleine gedrückt. Ihre Zähne greifen ineinander, also dreht sich auch das große Zahnrad, langsam und in die andere Richtung.",
    "Der Hebel schwingt auf einem Stift. Die Welle des großen Zahnrads geht durch einen gebogenen Schlitz im Hebel und durch einen geraden Schlitz im Rahmen. Der gebogene Schlitz ist nicht um den Stift zentriert. Ein Ende ist weiter vom Stift entfernt als das andere. Wenn der Hebel nach unten schwingt, gleitet der Schlitz an der Welle vorbei und zieht sie näher an den Stift. Der gerade Schlitz lässt sie sich nur nach hinten bewegen, deshalb verlässt das große Zahnrad das kleine.",
    "Probiere Unten, ausgerückt aus. Achte darauf, wie die Welle zurückgleitet und das große Zahnrad zum Stillstand kommt. Bring den Hebel dann wieder nach oben und sieh, wie sich die Zähne wiederfinden."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die genaue Form des Rahmens und des Hebels, der gleitende Block, die Zähnezahlen und die Größen sind erfunden. Das ferne Lager der Scheibenwelle und der Riemen sind weggelassen. Echte Zahnräder bräuchten vielleicht einen kleinen Stoß, um Zahn in Lücke zu gleiten; das Modell richtet sie beim Schließen aus.",
  values: {},
  text: "Wird verwendet, um das Geschwindigkeitsgetriebe an Drehbänken ein- und auszurücken. Wenn man den Hebel niederdrückt, wird die Welle des großen Rades nach hinten gezogen, weil der Schlitz, in dem sie gleitet, außermittig zur Mitte oder zum Drehpunkt des Hebels geschnitten ist,"
});
