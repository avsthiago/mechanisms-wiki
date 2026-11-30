M507.tr(116, {
  title: "Dubbele tandheugel in plaats van een kruk",
  lede: "Een frame glijdt heen en weer in een rechte lijn, als een lade. Twee getande staven op het frame laten één as draaien, en de as draait altijd dezelfde kant op. Hij verandert recht duwen en trekken in gelijkmatig draaien, het werk dat een kruk doet.",
  alt: "Een rechthoekig frame ligt op een bed. Een getande staaf loopt langs de voorrand, onder een as, en een andere getande staaf loopt langs de achterrand, boven de as. Twee tandwielen op de as grijpen in de staven. Buiten elk tandwiel zit een wiel met schuine tanden vast aan de as, en een vinger op het tandwiel rust erop.",
  parts: {
    frame: { name: "Glijdend frame en tandheugels", note: "Een frame met aan elke lange zijde een getande staaf, een tandheugel genoemd. De ene staaf zit onder de as en de andere erboven, en ze zitten in de diepte naast elkaar. Kijk naar het rode blok op het frame." },
    pinion: { name: "Losse tandwielen", note: "Twee tandwielen die los op de as zitten, één voor elke tandheugel. Ze draaien de ene kant op als het frame naar rechts gaat en de andere kant op als het naar links gaat." },
    pawl: { name: "Palen", note: "Een pal is een vinger op een tandwiel die rust op de schuine tanden van het palrad ernaast. Hij duwt de ene kant op en glijdt weg de andere kant op. Degene die rood wordt, duwt." },
    shaft: { name: "As en palraderen", note: "De as heeft aan elk uiteinde van het paar een vast palrad. Elk heeft schuine tanden. Het rode merkteken op het uiteinde van de as gaat altijd dezelfde kant op rond." }
  },
  controls: { stroke: { label: "Lengte van de slag", presets: { "50": "Kort", "100": "Middel", "160": "Lang" } } },
  speed: { label: "Slagen", unit: " per min" },
  readouts: { x: "Frame", t: "As" },
  viewLabels: { "3d": "3D", front: "Voor", top: "Boven" },
  how: [
    "Het frame glijdt naar links en rechts. Zijn twee getande staven laten twee tandwielen op de as draaien. Doordat de ene staaf onder de as zit en de andere erboven, draaien de tandwielen altijd in tegengestelde richting. Elk tandwiel heeft een vinger, een pal genoemd, die op een palrad rust, een wiel met schuine tanden. Het palrad zit vast aan de as.",
    "Als het frame naar rechts gaat, draait het voorste tandwiel de ene kant op. Zijn pal pakt een tand en duwt de as rond. Het achterste tandwiel draait de andere kant op, dus zijn pal glijdt over de tanden en klikt. Als het frame naar links gaat, wisselen de taken. Het achterste tandwiel duwt de as nu dezelfde kant op als eerst. Zo draait de as nooit terug.",
    "Kijk naar de pal die rood wordt. Na elke wisseling van richting is er een korte wachttijd voordat de andere pal een tand pakt. Probeer de korte slag, dan de lange, en vergelijk hoe ver het rode merkteken op de as bij elke slag rondgaat."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont het ovale frame met een staaf aan elk uiteinde. Het bed, de achterplaat, het rode blok, de wijzerplaten op de uiteinden van de as, de afmetingen en het aantal tanden zijn verzonnen. De tandwielen staan aan tegenovergestelde kanten van de as, zodat ze in tegengestelde richting draaien. Daardoor laten beide palraderen de as dezelfde kant op draaien. Een echte as zou tussen de duwen door een beetje doorlopen. Hier stopt hij meteen.",
  values: { " turns": " omwentelingen" },
  text: "Een vervanging voor de kruk. De heen-en-weergaande rechtlijnige beweging van het frame dat de dubbele tandheugel draagt, brengt een gelijkmatige draaiende beweging van de rondselas voort. Voor elke tandheugel wordt een apart rondsel gebruikt, en de twee tandheugels liggen in verschillende vlakken. Beide rondsels zitten los op de as. Buiten elk rondsel zit een palrad vast op de as, en een pal bevestigd aan het rondsel grijpt erin, waarbij het ene palrad zijn tanden in de ene richting heeft staan en het andere zijn tanden in de tegenovergestelde richting. Als de tandheugels de ene kant op bewegen, draait het ene rondsel de as met behulp van zijn pal en palrad, en als de tandheugels de tegenovergestelde kant op bewegen, werkt het andere rondsel op dezelfde manier, waarbij één rondsel altijd los op de as draait."
});
