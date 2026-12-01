M507.tr(484, {
  title: "Spiraal om een cilinder",
  lede: "Een brede schoep is om een trommel gewonden, zoals de draad van een schroef. Als wind of water langs de trommel stroomt, duwt het tegen de schuine schoep en draait de trommel. De as kan dan een machine aandrijven.",
  alt: "Een trommel op een as tussen twee staanders, met een brede spiraalschoep eromheen. Blauwe stippen stromen langs de trommel van links naar rechts.",
  parts: {
    blade: { name: "Spiraalschoep", note: "Een dunne schoep die om de trommel is gewonden, zoals een schroefdraad. De stroom duwt tegen zijn schuine vlak." },
    drum: { name: "Trommel", note: "Draagt de schoep en draait ermee mee. Kijk naar de rode streep om te zien hoe hij ronddraait." },
    shaft: { name: "As", note: "Loopt door de trommel en draait in de twee staanders. Hij voert het draaien naar een machine." }
  },
  controls: { turns: { label: "Schoep", options: { "0.5": "Een halve slag", "1": "Een slag", "2": "Twee slagen" } } },
  readouts: { v: "Stroom", r: "Trommel" },
  speed: { label: "Stroom", unit: " van 30" },
  how: [
    "Het water stroomt langs de trommel, van het ene uiteinde naar het andere. Elk stukje water raakt de schuine schoep en duwt ertegen. Een duw op een schuin vlak is deels een duw opzij, dus de schoep zwaait rond en de trommel draait mee.",
    "Kijk naar de stippen. Ze bewegen in rechte lijnen en gaan nooit dwars door de schoep. Terwijl de trommel draait, lijkt de schoep met het water mee te schuiven, zoals een schroef die in een moer draait. In een omwenteling van de trommel schuift het water een draai van de schoep verder.",
    "Probeer de instelling van de schoep. Met een halve slag schoep draait de trommel langzaam. Met twee slagen liggen de draaiingen dichter bij elkaar, dus de trommel moet sneller draaien om bij te blijven met dezelfde stroom."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De voet, de stroom en zijn snelheid zijn verzonnen. Hier draait de trommel precies gelijk op met de stroom. Een echte schuift een beetje door en draait iets langzamer, en heeft een sterkere stroom nodig om een last aan te drijven.",
  values: {},
  text: "Een spiraal die om een cilinder is gewonden om de beweging van de wind of van een waterstroom om te zetten in draaiende beweging."
});
