M507.tr(88, {
  title: "Nok en stoppen",
  lede: "Een nok draait de hele tijd, maar de schijf erachter beweegt in sprongen. Elke omwenteling van de nok duwt de schijf een halve omwenteling verder en laat hem dan rusten. Zo wordt gelijkmatig draaien draaien met stoppen.",
  alt: "Een grote platte schijf met twee vierkante pennen vlak bij zijn rand, een aan elke kant. Ervoor draait een kleinere platte nok, in de vorm van een slakkenhuis, op een as een beetje opzij van het midden van de schijf. Een trede op de rand van de nok zit vlak onder de linkerpen.",
  parts: {
    cam: { name: "Nok", note: "Een platte plaat in de vorm van een slakkenhuis, vast op de draaiende as. De trede op zijn rand grijpt de stoppen en duwt ze." },
    disc: { name: "Schijf", note: "Draait om zijn eigen middelpunt, een beetje opzij van de as van de nok. Hij beweegt alleen terwijl de nok een van zijn stoppen duwt." },
    stops: { name: "Stoppen", note: "Twee vierkante pennen op de schijf, tegenover elkaar. Kijk ernaar: de trede duwt de ene en laat hem dan los." },
    brake: { name: "Rem", note: "Een blokje dat door een veer op de rand van de schijf wordt gedrukt. Het wrijft net genoeg om de schijf stil te houden terwijl hij rust." }
  },
  controls: { centre: { label: "Middelpunt van de schijf", options: { off: "Naast de as van de nok", on: "Op de as van de nok" } } },
  readouts: { cam: "Nok", disc: "Schijf" },
  how: [
    "De nok draait gelijkmatig. Zijn rand heeft een trede. Als de trede rondkomt, grijpt hij een stop op de schijf en duwt die. Terwijl hij duwt, draait de schijf met de nok mee.",
    "De schijf draait om een middelpunt een beetje opzij van de as van de nok. De stop die wordt geduwd, beweegt dus langzaam weg van de as van de nok. Na een halve omwenteling is hij voorbij de top van de trede en glipt hij eraf. De schijf rust terwijl de nok zijn omwenteling afmaakt. De rest van de rand van de nok loopt naar binnen schuin af, dus hij glijdt langs de wachtende stoppen. Dan bereikt de trede de andere stop, die nu wacht waar de eerste begon.",
    "Probeer Op de as van de nok. Nu blijft de stop altijd even ver van de as van de nok. Hij glipt nooit van de trede, dus de schijf draait gewoon met de nok mee. Vergelijk de twee aflezingen bij elke keuze."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De vorm van de rand van de nok is uitgerekend, zodat de trede elke stop pakt en hem na een halve omwenteling loslaat. De plaat erachter, de vaste ronde naaf waarop de schijf draait en alle afmetingen zijn verzonnen. Brown zegt niet wat de schijf stilhoudt terwijl hij rust, dus er is een remblokje met een veer toegevoegd. De keuze van het middelpunt van de schijf is toegevoegd om te laten zien waarom de twee middelpunten uit elkaar moeten liggen.",
  values: { " turns": " omwentelingen" },
  text: "Ononderbroken draaiende beweging omgezet in onderbroken draaiende beweging. Het schijfwiel, B, dat de stoppen, C, D, draagt, draait op een middelpunt dat excentrisch ligt ten opzichte van de nok, A. Als aan de nok A een ononderbroken draaiende beweging wordt gegeven, wordt aan het wiel B een onderbroken draaiende beweging gegeven. De stoppen komen bij elke halve omwenteling los van de verschuiving van de nok, en het wiel B blijft in rust tot de nok zijn omwenteling heeft voltooid, waarna dezelfde beweging zich herhaalt."
});
