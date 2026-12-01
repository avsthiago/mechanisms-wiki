M507.tr(126, {
  title: "Hoekhefboom",
  lede: "Een touw trekt recht naar beneden. Een hefboom met een knik, een hoekhefboom, maakt van die trek een trek opzij. Zo kan een trek om een hoek worden gestuurd, bijvoorbeeld van een pedaal naar een rem ver weg.",
  alt: "Een katrol linksboven met een touw erover. Het rechter touw hangt naar beneden tot een gebogen hefboom in de vorm van een L. De hefboom draait om een vaste pen in zijn hoek. Zijn andere uiteinde trekt een tweede touw opzij.",
  parts: {
    pulley: { name: "Katrol", note: "Ze draait op een vaste as. Het touw loopt eroverheen, dus een trek aan de ene kant tilt de andere kant op." },
    rope: { name: "Touwen", note: "Eén touw hangt van de katrol naar beneden. Een ander gaat naar rechts. De rode merktekens laten zien hoe ver elk touw beweegt." },
    crank: { name: "Hoekhefboom", note: "Een hefboom met twee armen in een rechte hoek. Hij draait om een vaste pen in zijn hoek." },
    pin: { name: "Pennen", note: "De vaste pen in de hoek en de pennen waar de touwen aan vastzitten. Kijk naar de onderste: ze gaan langs kleine bogen." }
  },
  controls: { b: { label: "Onderste arm", options: { "60": "Kort", "97": "Zoals getekend", "150": "Lang" } } },
  readouts: { in: "Touw omlaag", out: "Touw opzij", ang: "Draaiing hefboom" },
  how: [
    "De bovenste arm van de hoekhefboom is vastgebonden aan het touw dat van de katrol hangt. De onderste arm is vastgebonden aan een tweede touw dat zijwaarts loopt. De hefboom draait om een vaste pen in zijn hoek.",
    "Als het hangende touw naar beneden wordt getrokken, gaat de bovenste arm omlaag en draait de hefboom. De onderste arm zwaait naar rechts en trekt aan het zijwaartse touw. Een lange arm beweegt verder dan een korte, dus de twee touwen bewegen niet even ver.",
    "Probeer Kort, dan Lang en kijk naar de cijfers. Een langere onderste arm trekt het zijwaartse touw verder. Het hangende touw beweegt even ver als eerst."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De as, de palen achter de katrol en de hefboompen en de voet zijn verzonnen. De touwen zijn dik getekend en lopen door tot voorbij de rand, zoals in de tekening. De korte en lange onderste armen zijn toegevoegd om te vergelijken.",
  text: "Een hoekhefboom, gebruikt om de richting van elke kracht te veranderen."
});
