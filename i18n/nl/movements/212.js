M507.tr(212, {
  title: "Geneefse stop",
  lede: "Een stop die ervoor zorgt dat de veer van een horloge maar een bepaald aantal omwentelingen kan worden opgewonden, en dan de sleutel blokkeert. Een wiel met één vinger draait een sterrad per omwenteling één stap verder. Eén kant van de ster is niet uitgesneden, en die kant houdt het tegen.",
  alt: "Een grote ronde schijf onderaan met één korte rode vinger op de rand, en erboven een sterrad met vijf sleuven. Tussen twee sleuven, rechtsboven, is de ster niet uitgehold maar heeft hij een volle ronde rand. Een opwindsleutel zit op de voorkant van de schijf.",
  parts: {
    drive: { name: "Vingerwiel", note: "Een ronde schijf met één vinger op de rand, die door de sleutel wordt gedraaid. Kijk hoe de rode vinger het sterrad bij elke omwenteling één stap verder zet." },
    driven: { name: "Sterrad", note: "Het heeft voor elke stap een sleuf, met tussen de meeste een holte. Eén kant heeft geen holte en blijft rond. De donkere streep wijst naar die kant zonder uitsnede, en dat is de stop." },
    crank: { name: "Opwindsleutel", note: "De sleutel waarmee het horloge wordt opgewonden. Hij draait het vingerwiel mee met de veeras." }
  },
  readouts: { wound: "Opgewonden", state: "Sleutel" },
  how: [
    "Draai aan de sleutel en de ronde schijf draait mee. Bij elke omwenteling glijdt de vinger één keer in een sleuf van het sterrad. Hij duwt de ster één sleuf verder en glijdt er dan weer uit. Daartussen zit de ronde rand van de schijf in een holte van de ster en houdt hem vast.",
    "Eén kant van de ster heeft geen holte. Hij heeft een volle ronde rand. Als die kant langs de schijf moet draaien, stoot hij tegen de rand van de schijf en kan niet verder. Zo stopt de sleutel na een paar omwentelingen, en kan de veer niet te strak worden opgewonden.",
    "Laat het lopen en kijk hoe de omwentelingen oplopen tot de sleutel stopt. Dan draait hij de andere kant op, terwijl de veer afloopt, tot de kant zonder uitsnede hem van de andere kant weer tegenhoudt. Tel de omwentelingen tussen de twee stops."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De sleutel, de plaat die de assen draagt en de maten zijn verzonnen. De holtes, de sleuven en de uitsparingen naast de vinger zijn zo berekend dat de vinger de ster precies één sleuf verzet en niets schuurt. Het model stopt op de plek waar de kant zonder uitsnede de schijf voor het eerst raakt. De veer zelf is weggelaten, dus het model draait gewoon terug om het afwinden te laten zien.",
  values: { " turns": " omwentelingen", "Stopped": "Gestopt", "Winding": "Opwinden", "Unwinding": "Afwinden" },
  text: "Wat de \"Geneefse stop\" wordt genoemd, gebruikt in Zwitserse horloges om het aantal omwentelingen bij het opwinden te beperken; het bolle gebogen deel a, b van het wiel B dient als stop."
});
