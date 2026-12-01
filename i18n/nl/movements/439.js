M507.tr(439, {
  title: "Zichzelf ledigende emmer",
  lede: "Een emmer en een zwaar gewicht hangen aan de twee uiteinden van een koord over een katrol. Water dat in de emmer valt maakt hem zwaarder, dus hij zakt. Onderaan gaat een klep open en loopt het water eruit, en het gewicht trekt de emmer weer omhoog. Eén gelijkmatige waterstroom geeft een beweging op en neer.",
  alt: "Een katrol op een paal met een koord eroverheen. Rechts hangt een houten emmer onder een trog die er water in giet. Links hangt een zwaar gewicht. Onder de emmer, boven de grond, steekt een korte klepstang uit.",
  parts: {
    pulley: { name: "Katrol", note: "Een wiel op een paal waar het koord overheen loopt. Hij draait de ene kant op als de emmer zakt en terug als hij stijgt." },
    cord: { name: "Koord", note: "Verbindt de emmer met het gewicht. Als de ene kant omlaag gaat, gaat de andere omhoog." },
    bucket: { name: "Emmer", note: "Vult zich uit de trog. Zijn gewicht verandert als het water erin komt en eruit gaat, en dat laat hem bewegen." },
    weight: { name: "Tegengewicht", note: "Zwaarder dan de lege emmer, lichter dan de volle. Het wint als de emmer leeg is en verliest als hij vol is." },
    valve: { name: "Klepstang", note: "Een korte stang onder de emmer. Als hij de grond raakt, wordt hij omhoog geduwd en gaat het gat open, zodat het water eruit loopt. Kijk ernaar." }
  },
  controls: { flow: { label: "Water erin gegoten", presets: { 1: "Een straaltje", 2: "Gelijkmatig", 5: "Een vloed" } } },
  readouts: { w: "Water", v: "Klep", n: "Keren gekanteld" },
  how: [
    "Water stroomt uit de trog in de emmer. Als de emmer zwaarder wordt, begint hij te zakken en wordt het gewicht aan de andere kant van de katrol omhoog getrokken.",
    "Als de stang onder de emmer de grond raakt, wordt hij omhoog geduwd en gaat een gat in de bodem open. Het water loopt eruit. Nu is de emmer lichter dan het gewicht, dus zakt het gewicht en wordt de emmer weer omhoog naar de trog getild. De klep sluit als hij de grond verlaat.",
    "Probeer een straaltje: de emmer doet er lang over om vol te raken, dus hij wacht bovenaan. Probeer een vloed: hij loopt zo snel vol tijdens het omhoog gaan dat hij omkeert voordat hij de top bereikt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De paal achter de katrol, de grond en de trog zijn verzonnen, zodat de machine blijft staan. De gewichten, de grootte van het gat en de snelheden zijn gekozen zodat de cyclus werkt. Een voetring onder de emmer laat het water eronder wegstromen. De beweging is uitgerekend uit de gewichten, met wat weerstand van de lucht en de katrol.",
  values: { "shut": "dicht" },
  keep: ["open"],
  text: "Een manier om een heen en weer gaande beweging uit een voortdurende val van water te halen, door middel van een klep in de bodem van de emmer die opengaat door de grond te raken en zo de emmer leegt, waarna de emmer weer stijgt door de werking van een tegengewicht aan de andere kant van de katrol waaraan hij is opgehangen."
});
