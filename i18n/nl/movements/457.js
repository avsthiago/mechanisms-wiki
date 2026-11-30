M507.tr(457, {
  title: "Putzwengel",
  lede: "Een lange paal rust op een stijl, met een zwaar gewicht aan het korte uiteinde. De emmer hangt aan het lange uiteinde en wordt in de put neergelaten. Het gewicht doet een deel van het optillen, dus het is makkelijker om een volle emmer omhoog te halen.",
  alt: "Een lange paal loopt schuin omhoog vanaf een boomstijl links. Een touw hangt aan de punt en draagt een emmer boven een ronde put. Een gewichtsblok hangt rechts aan het korte uiteinde van de paal.",
  parts: {
    pole: { name: "Paal", note: "Rust op de stijl en kantelt als een wip. Het rode merkteken is het uiteinde van het touw. Kijk hoe het op en neer gaat." },
    weight: { name: "Tegengewicht", note: "Hangt aan het korte uiteinde. Het trekt dat uiteinde omlaag, dus het uiteinde met de emmer gaat omhoog." },
    rope: { name: "Touw", note: "Hangt aan het lange uiteinde van de paal en houdt de emmer vast." },
    bucket: { name: "Emmer", note: "Gaat de put in, vult zich met water en komt weer omhoog." }
  },
  controls: { cw: { label: "Tegengewicht", options: { none: "Geen", half: "De helft van de last", full: "De hele last" } } },
  readouts: { hand: "Hand", fill: "Emmer" },
  how: [
    "De paal kantelt op de stijl als een wip. Het lange uiteinde draagt de emmer. Het korte uiteinde draagt een zwaar gewicht. Als het ene uiteinde omlaag gaat, gaat het andere omhoog.",
    "Een volle emmer weegt ongeveer twee keer zoveel als het gewicht. Een lege emmer weegt minder dan het gewicht. Dus je trekt omlaag om de lege emmer te laten zinken. Het gewicht doet dan de helft van het werk om hem weer omhoog te tillen.",
    "Probeer Geen tegengewicht, dan De helft van de last en dan De hele last. Kijk naar de aanwijzing bij Hand als de emmer vol is."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De paal, de stijl, de put, het touw en de gewichten van de emmer en het tegengewicht zijn verzonnen. De op-en-neerbeweging wordt aangedreven door een vast ritme in plaats van door een persoon. Het water wordt bovenaan in een klein trogje uitgegoten.",
  values: { " kg down": " kg omlaag", " kg up": " kg omhoog" },
  text: "Gewone manier om water uit niet erg diepe putten te halen. Het tegengewicht is ongeveer de helft van het te heffen gewicht, zodat de emmer als hij leeg is omlaag moet worden getrokken, en bij het omhoog halen als hij vol is door het tegengewicht wordt geholpen."
});
