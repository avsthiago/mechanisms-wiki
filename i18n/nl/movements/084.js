M507.tr(84, {
  title: "Nok en dubbel tandheugelframe",
  lede: "Een draaiende nok kan een frame naar links duwen, naar rechts duwen, of met rust laten. Wat er gebeurt, hangt alleen af van hoe hoog het frame hangt. Een machine gebruikte dit om zijn stoomklep beetje bij beetje te openen of te sluiten.",
  alt: "Een lang frame met afgeronde uiteinden heeft zaagtanden langs zijn boven- en onderbinnenrand. Het hangt aan een stang door een lus waarvan de pennen in een gleuf in het frame zitten. Een wiel met vier armen draait in het midden van het frame, en een nokje op elke arm kan één rij tanden bereiken. Stangen aan de uiteinden van het frame schuiven door gleuven in twee palen.",
  parts: {
    cam: { name: "Nok", note: "Een wiel met een kort nokje op elk van zijn vier armen. Het draait de hele tijd. Kijk naar het rode nokje om de omwentelingen te tellen." },
    frame: { name: "Tandheugelframe", note: "Een frame met een rij zaagtanden op zijn bovenrand en een andere op zijn onderrand. Zijn eindstangen schuiven in de gleuven van de twee palen." },
    rod: { name: "Hangende stang", note: "Houdt het frame omhoog met een lus met twee pennen. De pennen zitten in een lange gleuf, dus het frame kan opzij schuiven maar moet met de stang op en neer." }
  },
  controls: { rod: { label: "Stang", options: { up: "Omhoog", mid: "Midden", down: "Omlaag" } } },
  readouts: { turns: "Nok", pos: "Frame" },
  how: [
    "De nok draait in de ruimte tussen de twee rijen tanden. Als het frame in het midden hangt, missen de nokjes beide rijen. De nok draait rond en het frame blijft stil.",
    "Til de stang op en de onderste rij tanden komt omhoog in de baan van de nokjes. De nokjes passeren het laagste punt van de cirkel naar rechts bewegend, dus elk duwt het frame één tand naar rechts. Zet de stang omlaag en de bovenste rij ontmoet de nokjes in plaats daarvan. Op het hoogste punt van de cirkel bewegen ze naar links, dus het frame gaat naar links. Als een rij zonder tanden raakt, missen de nokjes hem en stopt het frame aan het eind van zijn gleuf.",
    "Het model begint met de stang omhoog. Tel: vier nokjes brengen het frame vier tanden verder bij elke omwenteling van de nok. Probeer dan Midden, dan Omlaag. In een machine tilde of zakte een snelheidsregulateur de stang, en het frame opende of sloot de stoomklep."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont de nok als een wiel met spaken, dus hier draagt elke arm een nokje dat de tanden bereikt. De palen, de voet, de bovenste balk die de stang geleidt, de standaard van de as en alle afmetingen en aantallen tanden zijn verzonnen. De rijen tanden zijn kort gehouden, zodat ze net opraken als het frame het eind van zijn gleuf bereikt.",
  values: { " turns": " omwentelingen", " teeth": " tanden" },
  text: "Het dubbele tandheugelframe, B, hangt aan de stang, A. Aan de nok, D, wordt een ononderbroken draaiende beweging gegeven. Als de as van de nok halverwege tussen de twee tandheugels staat, werkt de nok op geen van beide; maar door de stang A op te tillen of te laten zakken, komt de onderste of de bovenste tandheugel binnen bereik van de nok, en wordt het tandheugelframe naar links of rechts bewogen. Deze beweging is gebruikt in verband met de regulateur van een machine, waarbij de stang A met de regulateur was verbonden, en het tandheugelframe met de smoorklep of regelklep."
});
