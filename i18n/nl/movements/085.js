M507.tr(85, {
  title: "Ertsstamper",
  lede: "Een zware rechtopstaande stang wordt door gebogen armen op een draaiende as opgetild en dan losgelaten. Hij valt door zijn eigen gewicht en slaat op het gesteente eronder. Molens als deze vermaalden vroeger erts om het metaal eruit te halen.",
  alt: "Een hoog frame met een gebogen achterkant. Links schuift een rechtopstaande stang met een zware klokvormige voet in twee geleiders. Een klein blok steekt uit de stang, en twee gebogen armen op een as ernaast grijpen om beurten onder het blok.",
  parts: {
    shaft: { name: "Aandrijfas en wippers", note: "De as draait de hele tijd. Zijn gebogen armen, wippers genoemd, grijpen onder het blok op de stang en tillen hem op." },
    stamp: { name: "Stamper", note: "Een zware stang met een dikke voet. Hij schuift op en neer in twee geleiders op het frame." },
    tappet: { name: "Tilblok", note: "Een blok vast op de stang, een tikker genoemd. Kijk hoe de wipper eronder schuift, het optilt en dan wegglipt." },
    die: { name: "Aambeeld", note: "Het harde blok waarop de stamper valt. Het erts dat vermalen moet worden, ligt erbovenop." }
  },
  controls: { n: { label: "Wippers op de as", options: { "1": "Een", "2": "Twee", "3": "Drie" } } },
  readouts: { t: "As", b: "Slagen" },
  how: [
    "De as draait met de klok mee. Een wipper komt rond onder het blok op de stang en tilt de hele stamper op. Dan glipt de punt van de wipper onder het blok vandaan.",
    "Niets houdt de stamper nu omhoog, dus hij valt door zijn eigen gewicht en slaat met een knal op het aambeeld. Hij ligt daar tot de volgende wipper rondkomt. De rand van de wipper is gebogen, zodat hij met een gelijkmatig tempo recht omhoog duwt, zonder de stang opzij te schuiven.",
    "Elke wipper geeft één slag bij elke omwenteling van de as. Probeer één wipper, dan drie, en tel de slagen in één omwenteling."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het aambeeld, het lager dat de as draagt, de vorm van de wippers, de afmetingen en het gewicht van de stamper zijn verzonnen. Het blok zit voor de stang, zodat de wippers er langs kunnen. Een en drie wippers zijn ter vergelijking toegevoegd.",
  values: { " turns": " omwentelingen" },
  text: "Onderbroken heen en weer gaande rechtlijnige beweging wordt aan de stang, A, gegeven door de ononderbroken draaiing van de as die de twee nokken of wippers draagt, die op de uitsteeksel, B, van de stang werken en hem zo optillen. De stang valt door zijn eigen gewicht. Gebruikt voor ertsstampers of vermalers, en voor hamers."
});
