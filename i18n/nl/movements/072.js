M507.tr(72, {
  title: "Tilhamer",
  lede: "Een draaiend wiel met nokken tilt een zware hamer op en laat hem vallen, steeds opnieuw. Elke nok geeft één slag. Oude smidsen gebruikten dit, met een waterrad dat het werk deed, om heet ijzer in vorm te slaan.",
  alt: "Een lange hamerarm wipt op een pen aan zijn rechtereind. Zijn zware kop rust op een ijzeren staaf op een hoog aambeeldblok links. Onder het midden van de arm draait een wiel met vier gebogen nokken, dat de arm met een korte uitstekende knop optilt en hem dan laat vallen.",
  parts: {
    wiper: { name: "Nokkenwiel", note: "Een wiel met vier gebogen nokken, wippers genoemd. Elk tilt de hamer één keer per omwenteling op. Kijk naar de rode nok om de omwentelingen te tellen." },
    hammer: { name: "Hamer", note: "Een zware kop op een lange arm, de hamersteel genoemd. De arm wipt op een pen aan zijn rechtereind." },
    lug: { name: "Knop", note: "Een kort nokje onder de arm. De nokken duwen erop om de hamer op te tillen." },
    work: { name: "IJzeren staaf", note: "Het hete ijzer dat in vorm wordt gebracht. Het ligt op het aambeeld, een zwaar blok dat elke slag opvangt." }
  },
  controls: { cams: { label: "Nokken op het wiel", options: { "2": "Twee", "4": "Vier", "6": "Zes" } } },
  readouts: { turns: "Wiel", blows: "Slagen" },
  how: [
    "Het wiel draait met de klok mee. Een nok schuift onder de knop en duwt hem omhoog. De arm wipt op zijn pen, dus de kop aan het verre eind stijgt nog hoger dan de knop.",
    "Als de punt van de nok langs de knop glipt, houdt niets de hamer meer omhoog. Hij valt door zijn eigen gewicht en slaat op het ijzer. Met vier nokken geeft het wiel vier slagen bij elke omwenteling.",
    "Probeer twee, vier en zes nokken en vergelijk de slagen met de omwentelingen van het wiel. Probeer dan zes nokken op topsnelheid. Kijk of de hamer tijd genoeg heeft om helemaal te vallen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De precieze vorm van de nokken, de paal die de as van het wiel draagt, de pen en de wangen waarop de arm wipt, en de ijzeren staaf zijn verzonnen. De hamer valt vrij door zijn eigen gewicht, zoals een echte. De keuze van twee of zes nokken is toegevoegd om te vergelijken.",
  values: { " turn": " omwenteling", " turns": " omwentelingen" },
  text: "Is een tilhamerbeweging, waarbij de omwenteling van de nok of het nokkenwiel, B, de hamer, A, vier keer per omwenteling optilt."
});
