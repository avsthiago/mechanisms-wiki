M507.tr(361, {
  title: "Penkoppeling voor een katrol",
  lede: "Een koord draait een katrol die los op een as zit. Schuif de katrol langs de as, dan raakt een pen op haar zijkant een pen op de as, en de as draait mee. Schuif je haar terug, dan is de as weer vrij. Zo zet je een machine eenvoudig aan en uit terwijl de aandrijfas blijft draaien.",
  alt: "Twee horizontale assen boven elkaar, elk in twee staande steunen. De aandrijfas heeft aan het ene eind een zwaar wiel, aan het andere eind een kruk en een trommel met een groef. Een koord loopt van de trommel naar beneden naar een katrol op de gedreven as. Een hefboom rechts schuift die katrol langs haar as. Een pen steekt omhoog uit de gedreven as en een tweede pen steekt uit de zijkant van de katrol.",
  parts: {
    upper: { name: "Aandrijfas", note: "Wordt gedraaid door de kruk. Het zware wiel erop houdt hem soepel in beweging." },
    cord: { name: "Koord", note: "Loopt van de bovenste trommel naar beneden om de katrol. Het rode merkteken zit erop." },
    pulley: { name: "Schuifkatrol", note: "Zit los op de gedreven as en kan dus draaien zonder de as mee te nemen. Ze schuift ook langs de as." },
    shaft: { name: "Gedreven as", note: "Draait alleen als de pen op de katrol tegen de pen op de as duwt." },
    pins: { name: "Pennen", note: "Een staat op de as en een steekt uit de katrol. Kijk naar ze. Als ze elkaar raken, wordt de as aangedreven." },
    lever: { name: "Hefboom", note: "Zwaait aan de rechter steun. Het uiteinde glijdt tussen twee schijven van de katrol en schuift haar op." }
  },
  controls: { cl: { label: "Katrol", options: { "0": "Los", "1": "Gekoppeld" } } },
  readouts: { u: "Aandrijfas", l: "Gedreven as", s: "Katrol verschoven" },
  how: [
    "Draai aan de kruk. De aandrijfas draait, en het koord laat de katrol eronder even snel draaien. Maar de katrol zit los op de gedreven as, dus de gedreven as blijft stilstaan.",
    "Druk nu op Gekoppeld. De hefboom schuift de katrol langs de as, en de pen op haar zijkant komt in de baan van de pen op de as. Na een deel van een omwenteling raken de pennen elkaar. De katrol duwt de as mee rond. Druk op Los en de pennen schuiven uit elkaar, zodat de as vertraagt en stopt.",
    "Probeer Gekoppeld, dan Los. Je ziet dat de pennen elkaar eerst moeten raken voordat de as start, dus je wacht even. Daarom past deze eenvoudige koppeling het best bij langzame machines."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De bovenste trommel is breed gemaakt, zodat het koord erop blijft terwijl de katrol schuift. De steunen, de basis, de beugel voor de hefboom en alle maten zijn toegevoegd of verzonnen. Door wrijving komt de gedreven as tot stilstand als hij wordt losgelaten.",
  values: {},
  text: "Nog een eenvoudige vorm van koppeling voor katrollen, bestaande uit een pen op de onderste as en een pen op de zijkant van de katrol. De katrol wordt met een hefboom of op andere wijze in de lengte van de as verschoven, om haar pen met de pen op de as in aanraking te brengen of er los van te maken."
});
