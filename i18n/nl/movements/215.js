M507.tr(215, {
  title: "Horlogestop, vierde soort",
  lede: "Een stop die ervoor zorgt dat de veer van een horloge maar een bepaald aantal omwentelingen kan worden opgewonden, en dan de sleutel blokkeert. Een pen op een ronde plaat zet een golvend sterrad per omwenteling één stap verder. Eén kant van de ster is niet uitgesneden, en die kant houdt de sleutel tegen.",
  alt: "Links een ronde plaat met een kleinere schijf op het vlak. De schijf heeft een diepe ronde hap uit de rechterkant, en een rode pen staat midden in de hap. Rechts een sterrad met zes smalle sleuven en een golvende rand. De pen zit in de sleuf het dichtst bij de schijf.",
  parts: {
    drive: { name: "Penplaat", note: "Een ronde plaat die door de sleutel wordt gedraaid. Ze draagt een schijf met een diepe hap eruit, en een pen midden in de hap. Kijk hoe de rode pen de ster bij elke omwenteling één stap verder zet." },
    driven: { name: "Sterrad", note: "Het heeft smalle sleuven helemaal rond, met tussen de meeste een ondiepe holte. Eén kant heeft geen holte en blijft helemaal rond. De donkere streep wijst naar die kant, en dat is de stop." },
    crank: { name: "Opwindsleutel", note: "De sleutel waarmee het horloge wordt opgewonden. Hij past op het vierkante uiteinde van de as en draait de penplaat." }
  },
  readouts: { wound: "Opgewonden", state: "Sleutel" },
  how: [
    "Draai aan de sleutel en de plaat draait mee. Bij elke omwenteling glijdt de pen één keer in een sleuf van de ster. Hij draait de ster één sleuf verder en glijdt er dan weer uit. De hap in de schijf geeft de punten van de ster ruimte om langs te draaien.",
    "De rest van de tijd zit de ronde rand van de schijf in een ondiepe holte van de ster en houdt hem vast. Eén kant van de ster heeft geen holte. Als die kant aan komt draaien, stoot hij tegen de rand van de schijf, vlak voorbij de hap. Dan kan de sleutel niet verder draaien.",
    "Laat het lopen en kijk hoe de omwentelingen oplopen tot de sleutel stopt. Dan draait hij terug terwijl de veer afloopt, en dezelfde kant zonder uitsnede houdt hem van de andere kant tegen. Tel de omwentelingen tussen de twee stops."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown zegt niet hoe deze stop werkt. Hier is het gelezen als een pen die een sterrad verder zet, met de kant zonder uitsnede getekend als een van de bolle kanten van de ster. De sleutel, de plaat die de assen draagt, de maten en de diepte van de holtes zijn verzonnen. De hap en de sleuven zijn zo berekend dat de pen de ster precies één sleuf verzet en niets schuurt. De veer zelf is weggelaten, dus het model draait gewoon terug om het afwinden te laten zien.",
  values: { " turns": " omwentelingen", "Stopped": "Gestopt", "Winding": "Opwinden", "Unwinding": "Afwinden" },
  text: "Andere varianten van de stop, waarvan de werking gemakkelijk te begrijpen is door vergelijking met 212."
});
