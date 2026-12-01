M507.tr(28, {
  title: "Borstelwielen",
  lede: "Een platte schijf draait op een staande as. Een klein wiel rust op zijn vlak en wordt door wrijving gedraaid. Schuif het kleine wiel dichter naar de rand en het draait sneller, zonder dat de machine hoeft te stoppen.",
  alt: "Een brede platte schijf op een staande as, bekleed met donker rubber. Erboven draagt een zijwaartse as tussen twee stijlen een klein wiel dat op het vlak van de schijf rust en langs de as kan schuiven.",
  parts: {
    disc: { name: "Schijf", note: "Een breed plat wiel op een staande as. Het doet het aandrijven. De bovenkant is met rubber bekleed zodat hij beter grijpt." },
    wheel: { name: "Klein wiel", note: "Rust op de schijf en wordt door wrijving gedraaid. Het kan langs zijn as schuiven. Kijk naar het rode merkteken om te zien hoe snel het draait." },
    shaft: { name: "Aangedreven as", note: "De zijwaartse as die het kleine wiel aandrijft. Een lange dunne strip erop, een spie genoemd, past in een groef in het wiel. Het wiel kan schuiven maar draait niet op zichzelf." }
  },
  controls: { d: { label: "Plek van het kleine wiel", unit: "% tot de rand", presets: { "15": "Dicht bij het midden", "45": "Midden", "85": "Dicht bij de rand", "-45": "Andere kant" } } },
  readouts: { disc: "Schijf", wheel: "Klein wiel" },
  how: [
    "De schijf draait en het kleine wiel draait mee, omdat de twee tegen elkaar wrijven. Niets anders verbindt ze. Rubber op het vlak van de schijf helpt hem te grijpen.",
    "Een punt bij de rand van de schijf legt bij elke omwenteling een lange weg af. Een punt bij het midden beweegt nauwelijks. De rand van het kleine wiel moet het stuk schijf bijhouden waarop het zit. Bij de rand draait het dus snel, en bij het midden draait het nauwelijks.",
    "Probeer het kleine wiel van dichtbij het midden naar dichtbij de rand te schuiven terwijl het draait. Schuif het dan voorbij het midden naar de andere kant en kijk hoe het de andere kant op draait."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont alleen de schijf, zijn as en het kleine wiel. De stijlen, het voetlager, de basis en de spie op de as zijn verzonnen, net als alle groottes. Een echte wrijvingsaandrijving slipt een beetje, dus het kleine wiel draait iets langzamer dan hier getoond.",
  text: "Deze worden soms \"borstelwielen\" genoemd. De onderlinge snelheden kunnen worden veranderd door de afstand van het bovenste wiel tot het midden van het onderste te veranderen. Het ene drijft het andere aan door wrijving of hechting, en die kan worden vergroot door het onderste met rubber te bekleden."
});
