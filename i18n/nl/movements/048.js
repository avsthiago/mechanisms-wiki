M507.tr(48, {
  title: "Koppelingsdoos met los tandwiel",
  lede: "Een tandwiel draait de hele tijd, maar de as waarop het zit blijft stil. Duw een schuivende koppeling tegen het tandwiel en de as gaat mee draaien. De motor hoeft nooit te stoppen.",
  alt: "Een klein tandwiel bovenaan drijft een groot tandwiel aan dat los op een as zit. Een getande helft van een koppeling zit vast aan het grote wiel. Een tweede getande helft schuift langs de as, bewogen door een gebogen hefboom eronder.",
  parts: {
    drive: { name: "Rondsel", note: "Het kleine aandrijvende tandwiel bovenaan. Het stopt nooit met draaien." },
    loose: { name: "Los tandwiel", note: "Gedraaid door het rondsel. Het zit niet vast aan de as, dus het draait op zichzelf. Een helft van de koppeling, met vierkante tanden die klauwen heten, zit vast aan zijn zijkant." },
    clutch: { name: "Schuivende koppeling", note: "De andere helft van de koppeling. Ze schuift langs de as op een lange spie, een veer genoemd, dus ze draait altijd mee met de as." },
    out: { name: "As", note: "De as die wordt aangedreven. Kijk naar de donkere streep bij zijn rechteruiteinde." },
    lever: { name: "Hefboom", note: "Duwt de schuivende koppeling naar binnen of trekt haar eruit. Een ring in een groef laat de koppeling draaien terwijl de hefboom haar vasthoudt." }
  },
  controls: { clutch: { label: "Koppeling", options: { in: "In", out: "Uit" } } },
  readouts: { in: "Aandrijfas", out: "Aangedreven as" },
  how: [
    "Een klein tandwiel, een rondsel genoemd, draait het grote tandwiel de hele tijd. Het wiel zit los op de as, dus de as blijft stil. Een helft van een koppeling zit vast aan de zijkant van het wiel en draait ermee.",
    "De andere helft schuift langs de as op een lange spie. Ze kan niet op de as draaien, alleen schuiven. Duw haar naar binnen en haar klauwen passen tussen de klauwen van de draaiende helft. Nu draaien het wiel, de koppeling en de as samen. Het grote wiel draait de andere kant op dan het rondsel, dus zijn snelheid heeft een minteken.",
    "Probeer In en kijk naar de klauwen. Ze wachten punt tegen punt tot de openingen langskomen, vallen dan naar binnen, en de as springt meteen op volle snelheid. Probeer Uit en de as loopt langzaam uit."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekende afgeronde tanden op de koppeling; hier worden vierkante klauwen gebruikt. In de tekening lijkt het rondsel binnen de rand van het grote wiel te zitten, dus hier grijpt het aan de bovenvoorkant van het wiel, wat van voren hetzelfde oogt. De maten, het aantal tanden, het onderstel en de handgreep zijn verzonnen.",
  values: {},
  text: "Koppelingsdoos. Het rondsel bovenaan geeft een ononderbroken draaibeweging aan het tandwiel eronder, waaraan de helft van de koppeling is bevestigd, en beide draaien los op de as. Als men de as in beweging wil brengen, wordt het andere deel van de koppeling, dat schuift op een spie of veer die op de as vastzit, met de hefboom in aangrijping geduwd."
});
