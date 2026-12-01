M507.tr(501, {
  title: "Kwikbarometer",
  lede: "Een gebogen glazen buis bevat een kolom kwik, een zwaar vloeibaar metaal. De lucht die op het open uiteinde drukt, houdt de kolom omhoog. Als de lucht harder drukt, stijgt de kolom, dus de buis laat veranderingen in het weer zien.",
  alt: "Een hoge glazen buis, tot een J gebogen. Het lange been is bovenaan gesloten en heeft een schaal naast zijn bovenkant. Het korte been is bovenaan open. Kwik vult de bocht en staat in het lange been veel hoger dan in het korte.",
  parts: {
    tube: { name: "Glazen buis", note: "Een buis die tot een J is gebogen. De lange kant is bovenaan gesloten en de korte kant is open naar de lucht." },
    mercury: { name: "Kwik", note: "Een vloeibaar metaal, meer dan dertien keer zo zwaar als water. Erboven, aan de top van de lange kant, is helemaal geen lucht." },
    scale: { name: "Schaal", note: "Streepjes om de hoogte van de kolom af te lezen, in centimeters kwik." }
  },
  controls: { air: { label: "Luchtdruk", unit: " hPa", presets: { "700": "Bergtop", "965": "Storm", "1013": "Normaal", "1040": "Mooi weer" } } },
  readouts: { p: "Lucht", h: "Kolom" },
  how: [
    "Kijk naar de twee kwikoppervlakken. Dat in de korte kant is open naar de lucht, en de lucht duwt erop. Dat in de lange kant heeft niets erboven, zelfs geen lucht. Dus de lucht duwt het kwik om de bocht en de lange kant op.",
    "Het kwik klimt tot zijn gewicht in evenwicht is met de duw van de lucht. Op een gewone dag is dat ongeveer 760 mm kwik, gemeten van het onderste tot het bovenste oppervlak. Als de lucht harder duwt, wordt de kolom langer, en als hij minder duwt, zakt de kolom. Dalende druk brengt vaak regen.",
    "Beide oppervlakken bewegen, evenveel maar de andere kant op. Dus de streepjes op de schaal staan half zo ver uit elkaar als echte centimeters. Probeer Storm, dan Mooi weer. Probeer dan Bergtop, waar veel minder lucht boven je zit."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het is op schaal getekend, dus veranderingen in het weer bewegen het kwik maar weinig. Het bord, de klemmen en de breedte van de buis zijn verzonnen, en het open uiteinde is met een doek bedekt getekend. Brown's schaal is in inches; deze is in centimeters.",
  values: {},
  keep: ["hPa"],
  text: "Kwikbarometer. Het langere been van de gebogen buis, waartegen de schaal in inches is aangebracht, is bovenaan gesloten, en het kortere is open naar de atmosfeer, of alleen bedekt met een poreus materiaal. De kwikkolom in het langere been, waaruit de lucht is verwijderd, wordt omhooggehouden door de druk van de lucht op het oppervlak van die in het kortere been, en stijgt of daalt naarmate de druk van de atmosfeer verandert. Het ouderwetse weerglas bestaat uit een soortgelijke buis die aan de achterkant van een wijzerplaat is bevestigd, en een vlotter die in het kortere been van de buis is gestoken en door een tandheugel en rondsel, of koord en katrol, met de spil van de wijzer is gekoppeld."
});
