M507.tr(63, {
  title: "Springend telwiel",
  lede: "Een schijf draait langzaam en gelijkmatig, maar het sterrad ernaast staat stil en springt dan. Elke sprong brengt het precies één punt verder. Zo zijn omwentelingen makkelijk te tellen, en daarom gebruiken meters en tellers dit.",
  alt: "Een lange hefboom, de valhefboom, wordt aan zijn linkerkant vastgehouden door een bladveer. Een grote schroef op de valhefboom draagt een pal waarvan de punt in een opening van een sterrad met twaalf punten zit. De puntige voet van de valhefboom rust op een pen van een schijf rechts.",
  parts: {
    disc: { name: "Schijf met pennen", note: "Draait gelijkmatig. Elke pen tilt de voet van de valhefboom op en glipt er dan onderuit." },
    star: { name: "Sterrad", note: "Het telwiel. Het beweegt alleen als de pal het duwt. Kijk naar het rode merkteken om de sprongen te tellen." },
    pawl: { name: "Pal", note: "Een vinger die het sterrad duwt, een pal genoemd. Hij hangt aan de schroef op de valhefboom. Zijn ronde buik hangt boven de schijf, dus de pennen tillen hem ook op." },
    drop: { name: "Valhefboom", note: "Een hefboom die aan zijn linkerkant door de bladveer wordt vastgehouden. De pennen tillen zijn puntige voet op. Hij draagt de schroef waaraan de pal hangt, en een kleine pen die op de arm van de pal neerkomt." },
    spring: { name: "Veer", note: "Een platte strook veerkrachtig staal. Hij buigt als de valhefboom omhoog gaat en gooit de valhefboom daarna weer omlaag." }
  },
  controls: { pins: { label: "Pennen op de schijf", options: { "1": "1 pen", "2": "2 pennen", "3": "3 pennen" } } },
  readouts: { disc: "Schijf", star: "Sterrad" },
  speed: { label: "Snelheid van de schijf", unit: " tpm" },
  how: [
    "De schijf draait de hele tijd. Een pen komt omhoog onder de gele valhefboom en de ronde buik van de rode pal en tilt ze langzaam allebei op. De bladveer links buigt. De punt van de pal komt uit zijn opening omhoog.",
    "De pen glipt eerst onder de buik van de pal vandaan. De pal valt en zijn punt zakt in de volgende opening van het sterrad. Even later glipt de pen onder de voet van de valhefboom vandaan. De veer gooit de valhefboom heel snel omlaag. De punt van de pal zit vast in zijn opening, dus hij duwt het sterrad één punt verder. De kleine pen op de valhefboom komt op de arm van de pal neer en houdt de punt diep in de opening. Het sterrad wacht dan stil tot de volgende pen komt.",
    "Hoe langzaam de schijf ook draait, elke sprong is even snel, dus de telling is makkelijk af te lezen. Probeer 1 pen, dan 3. Tel hoeveel punten het sterrad verder gaat bij elke omwenteling van de schijf."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown zegt dat de valhefboom en de pal door een veer links worden gedragen, dus hier zwaait de hele valhefboom op die veer. De grote schroef zit op de valhefboom en is het scharnier van de pal. Als de schroef vastzat aan de plaat, kon de pal de volgende opening nooit bereiken. Brown tekent de pal plat naast het sterrad. Hier zit hij net vóór het sterrad, en alleen zijn punt reikt achteruit in de openingen. Zo kan zijn buik over de punten van het sterrad heen als de pal valt. De plaat, het blok dat de veer vasthoudt en alle afmetingen zijn verzonnen.",
  values: { " turns": " omwentelingen", " point": " punt", " points": " punten" },
  text: "Springende of onderbroken draaiende beweging, gebruikt voor meters en omwentelingentellers. De valhefboom en de eraan vastzittende pal, gedragen door een veer links, worden opgetild door pennen in de schijf rechts. De pennen ontsnappen eerst van de pal, die in de volgende ruimte van het sterrad valt. Als de pen van de valhefboom ontsnapt, gooit de veer de valhefboom plotseling omlaag, en de pen daarop slaat tegen de pal, die door zijn werking op het sterrad het snel een deel van een omwenteling geeft. Dit herhaalt zich als elke pen voorbijkomt."
});
