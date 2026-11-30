M507.tr(157, {
  title: "Hoekhefboom en drijfstang",
  lede: "Een draaiende schijf trekt aan een stang en de stang laat een hefboom met een knik schommelen, de hoekhefboom. De andere arm van de hoekhefboom duwt een tweede stang op en neer. Een draaiende beweging wordt zo een rechte heen-en-weerbeweging, op een plek ver van de schijf.",
  alt: "Een grote schijf links met een pen bij de rand. Een lange dunne stang loopt van de pen naar de bovenkant van een hoekhefboom rechts. De andere arm reikt zijwaarts naar een stang die door een geleider omlaag hangt.",
  parts: {
    disc: { name: "Schijf", note: "Een plat wiel op een as. Het draait gelijkmatig en drijft al het andere aan." },
    pin: { name: "Pennen", note: "Ronde pennen die de onderdelen verbinden. Kijk naar de pen op de schijf. Hij gaat rond in een cirkel." },
    link: { name: "Drijfstang", note: "Een lange staaf van de schijfpen naar de bovenkant van de hefboom. Het ene uiteinde gaat rond, dus de staaf zwaait terwijl hij duwt en trekt." },
    lever: { name: "Hoekhefboom", note: "Een hefboom met twee armen op een knik. Hij draait om een vaste pen op de knik en schommelt heen en weer." },
    rod: { name: "Schuivende stang", note: "Een stang die hangt aan het uiteinde van de onderste arm van de hefboom. Een vaste geleider laat hem alleen op en neer bewegen." }
  },
  controls: { r: { label: "Pen op de schijf", options: { 40: "Dicht bij het midden", 55: "Midden", 70: "Ver" } } },
  readouts: { rod: "Stang", lev: "Hefboom", disc: "Schijf" },
  how: [
    "De pen op de schijf gaat rond in een cirkel. Hij trekt en duwt de lange stang. De stang laat de bovenkant van de hefboom schommelen, dus de hefboom zwaait heen en weer op zijn vaste pen.",
    "De onderste arm van de hefboom zwaait mee op en neer. Hij neemt de schuivende stang mee en de geleider houdt die stang in een rechte lijn. Een omwenteling van de schijf geeft een reis omhoog en een reis omlaag.",
    "Verplaats de pen op de schijf. Probeer dicht bij het midden, dan ver en kijk naar de waarde van de stang. Een pen die verder van het midden zit laat de hefboom verder zwaaien, dus de schuivende stang gaat verder."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De hoekhefboom is een stukje naar rechts geschoven ten opzichte van waar Brown hem tekent. Anders zou de drijfstang vastlopen als de pen dicht bij de hefboom langskomt. De as, de palen, de basis en de geleider zijn verzonnen. De onderste arm eindigt in een pen die glijdt in een gleuf in de kop van de stang, omdat het uiteinde van de arm een kleine boog beschrijft. De penstanden op de schijf zijn toegevoegd om te vergelijken.",
  values: {},
  text: "Een wijziging van de laatst beschreven beweging, waarbij een drijfstang de gleuf in de hoekhefboom vervangt."
});
