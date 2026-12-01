M507.tr(447, {
  title: "Vliegende veer",
  lede: "Een boot is met een lang touw vastgemaakt aan een anker ver stroomopwaarts. Met het roer schuin gezet duwt de rivier zelf hem van de ene oever naar de andere. Er zijn geen roeiriemen en geen zeil nodig.",
  alt: "Van boven gezien: een rivier die van links naar rechts stroomt tussen twee oevers. Links ligt een anker op de bodem met een boei erboven. Een lang touw loopt van de boei naar de voorkant van een boot midden in de rivier. Een roer steekt schuin uit de achterkant van de boot.",
  parts: {
    anchor: { name: "Anker en boei", note: "Het anker houdt vast op de rivierbodem. De boei houdt het touw uit de modder." },
    rope: { name: "Touw", note: "Bindt de voorkant van de boot aan de boei. Het houdt de boot tegen wegdrijven, dus de boot kan alleen in een boog rondzwaaien." },
    boat: { name: "Boot", note: "Zijn lange zijde kijkt een beetje de stroom in. Het water dat tegen die zijde duwt, beweegt hem naar de overkant." },
    rudder: { name: "Roer", note: "Houdt de boot schuin ten opzichte van de stroom. Bij elke oever wordt het de andere kant op gezet. Kijk naar de rode punt." }
  },
  controls: { al: { label: "Helling van de boot", presets: { 5: "Te weinig", 20: "Gebruikelijk", 30: "Steil" } } },
  speed: { label: "Tijdsnelheid" },
  readouts: { ang: "Hoek van het touw", vz: "Overwaarts", n: "Oversteken" },
  how: [
    "De rivier stroomt van links naar rechts. Het touw houdt de boot tegen wegdrijven, dus hij kan alleen in een boog rond de boei zwaaien. De voorkant van de boot wijst stroomopwaarts, een beetje naar de overkant gedraaid.",
    "De stroom treft de schuine zijde van de boot. Het water duwt hem deels stroomafwaarts en deels opzij. Het touw vangt het stroomafwaartse deel op. Het zijwaartse deel zwaait de boot naar de overkant. Bij de oever wordt het roer de andere kant op gezet en zwaait de boot terug.",
    "Probeer een kleine helling: de boot drijft een stukje en blijft dan in de rivier staan. Probeer dan 20 graden en 30 en kijk hoe de boot sneller oversteekt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. De rivier is iets breder getekend dan bij Brown, zodat de schuine boot past. Het rivierbed, de ketting van het anker en de maten zijn verzonnen. Het roer wordt niet apart uitgerekend: de boot wordt gewoon op de gekozen helling gehouden en draait langzaam om bij elke oever. De duw van het water is uitgerekend uit de stroom en de eigen snelheid van de boot.",
  text: "Deze manier om een boot van de ene oever van een rivier naar de andere te brengen is gebruikelijk op de Rijn en elders, en komt tot stand door de werking van de stroom op het roer, die de boot in een cirkelboog over de stroom voert, waarvan het middelpunt het anker is dat de boot tegen het afdrijven stroomafwaarts houdt."
});
