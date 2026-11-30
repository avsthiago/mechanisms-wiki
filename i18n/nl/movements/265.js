M507.tr(265, {
  title: "Kegeltrommel en schuivende rol",
  lede: "Een trommel met gebogen, hellende zijden draait met een vaste snelheid. Een rol rust erop en wordt erdoor gedraaid. Schuif de rol naar het grote uiteinde en hij draait sneller; naar het kleine uiteinde en hij draait langzamer.",
  alt: "Een trommel in de vorm van een trompetklok die op zijn zij ligt, het grote uiteinde links, op een as tussen twee lagers. Een lange schuine arm, rechts scharnierend, draagt een wiel dat bovenop de trommel rust.",
  parts: {
    drum: { name: "Trommel", note: "Draait met een vaste snelheid. Zijn zijden buigen naar binnen, dus hij is aan het ene uiteinde breed en aan het andere dun. De rode streep laat zien dat hij draait." },
    roller: { name: "Rol", note: "Rust op de trommel en wordt erdoor gedraaid. Hij kan langs zijn arm schuiven. Kijk naar de rode streep op zijn vlak." },
    arm: { name: "Arm", note: "Een stang die rechts scharniert. De rol schuift erlangs en draait hem. De arm stijgt en daalt om de rol op de trommel te houden." }
  },
  controls: { pos: { label: "Rol langs de trommel", presets: { 0: "Groot uiteinde", 50: "Midden", 100: "Klein uiteinde" } } },
  readouts: { roll: "Rol", rad: "Straal trommel" },
  viewLabels: { "3d": "Voorkant", side: "Uiteinde", top: "Bovenkant" },
  how: [
    "De trommel draait met een vaste snelheid. De rol rust erbovenop en wordt erdoor gedraaid, zoals een wiel een ander wiel draait door te wrijven. De arm waarop hij schuift scharniert rechts, dus hij kan stijgen en dalen met de omtrek van de trommel.",
    "Bij elke omwenteling van de trommel gaat het oppervlak onder de rol één keer rond de trommel. Bij het grote uiteinde is dat een lange weg, bij het kleine uiteinde een korte. De rand van de rol moet dezelfde afstand afleggen, dus zijn snelheid volgt de grootte van de trommel op de plek waar hij raakt.",
    "Schuif de rol van het grote naar het kleine uiteinde en kijk hoe de aflezing Rol daalt. Probeer het midden, dan het kleine uiteinde, en vergelijk. Let op hoe de arm kantelt als de rol gaat."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat niet zien hoe de rol wordt vastgehouden of verschoven; hier schuift hij op een stang die aan zijn rechteruiteinde scharniert, en de schuif beweegt hem. De rol is aan zijn rand iets afgerond, zodat hij de gebogen trommel op één punt raakt. De lagers, het scharnier en de voet zijn verzonnen.",
  values: { " rpm": " tpm" },
  text: "Veranderlijke beweging. Als de kegelvormige trommel een regelmatige cirkelvormige beweging heeft en de wrijvingsrol in de lengte wordt verplaatst, wordt een veranderlijke draaiende beweging van de wrijvingsrol verkregen."
});
