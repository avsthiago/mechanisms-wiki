M507.tr(411, {
  title: "Zelfregistrerende waterpas",
  lede: "Een landmeter duwt dit karretje over de grond, en het tekent elke helling op een rol papier. Een hangende slinger blijft rechtop terwijl het karretje kantelt, en het potlood eraan beweegt over het papier.",
  alt: "Een karretje met aan elk uiteinde een wiel met spaken en ertussen een hoog gewelfd frame, op heuvelachtige grond. Een trommel met lijnenpapier ligt dwars in het midden en wordt via een schroef en tandwiel door het linkerwiel gedraaid. Een slinger hangt aan de top van de boog met een potlood dat op de trommel drukt.",
  parts: {
    frame: { name: "Karretje", note: "Het gewelfde frame en de handgreep. De twee wielen zitten op de hoeken van een driehoek, dus het karretje kantelt precies zoveel als de grond ertussen." },
    wheels: { name: "Wielen", note: "Een wiel aan elk uiteinde. Elk wiel gaat eenmaal rond over de afstand tussen de twee wielen." },
    gear: { name: "Schroef en tandwiel", note: "Een schroef op de linkeras draait een tandwiel op de trommelas. Bij elke omwenteling van het wiel gaat het tandwiel een tand verder, dus de trommel draait langzaam." },
    drum: { name: "Papiertrommel", note: "Draagt lijnenpapier. Hij draait als het karretje beweegt, dus het papier beweegt onder het potlood." },
    pend: { name: "Slinger", note: "Hangt aan de top van de boog en wijst altijd recht omlaag. Kijk naar de rode potloodpunt eraan." }
  },
  controls: { g: { label: "Terrein", options: { level: "Vlak", gentle: "Zacht", hilly: "Heuvelachtig" } } },
  speed: { label: "Wielsnelheid" },
  readouts: { s: "Helling", t: "Afgerold" },
  values: { " turns": " omwentelingen" },
  how: [
    "Het karretje rolt over de grond en kantelt er op en neer mee. De slinger hangt aan de top van de boog en blijft recht omlaag wijzen. Als het karretje kantelt, schuift het potlood aan de slinger dus over de trommel, naar links bergop en naar rechts bergaf.",
    "De trommel wordt door het linkerwiel gedraaid, dus het papier beweegt mee met het karretje. De potloodlijn gaat over de trommel zover als de grond steil is. Langs de trommel houdt hij gelijke tred met de afgelegde afstand. De lijn op het papier is een opname van de helling op elk punt van de weg.",
    "Probeer Vlak, dan Zacht, dan Heuvelachtig. Op vlakke grond blijft het potlood op de middenlijn. Op heuvelachtige grond zwaait de lijn verder uit op de steile stukken."
  ],
  note: "Dit model is nagebouwd naar Brown's beschrijving en tekening. De schroef en het tandwiel die de trommel draaien, de beugels die hem vasthouden, de maten en de vorm van de grond zijn verzonnen. De slinger is stilhangend getoond. Een echte zou na elke hobbel een beetje nazwaaien. Brown's trommel kan ook opzij schuiven om een nieuwe strook papier te beginnen. Hier wordt de oude lijn na elke omwenteling van de trommel gewoon gewist.",
  text: "Zelfregistrerende waterpas voor landmeters. Bestaat uit een onderstel waarvan de vorm bepaald wordt door een gelijkbenige driehoek met horizontale basis. De omtrek van elk wiel is gelijk aan de basis van de driehoek. Een slinger halveert de basis wanneer het instrument op vlakke grond staat, en zakt bij een helling naar rechts of links van het midden, al naar gelang. Een trommel, door tandwielen van een van de wielen van het onderstel gedraaid, draagt in secties gelinieerd papier, waarop een potlood aan de slinger een profiel tekent dat overeenkomt met dat van de afgelegde grond. De trommel kan verticaal worden verschoven om bij elke gegeven schaal te passen, en horizontaal om te voorkomen dat vol papier verwijderd moet worden."
});
