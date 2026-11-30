M507.tr(226, {
  title: "Versnellen met gelijke kegeltandwielen",
  lede: "Zes kegeltandwielen, allemaal even groot, laten één tandwiel sneller draaien dan de as die het aandrijft. Een frame draagt één tandwiel rond de aangedreven as, en dat tandwiel draait onderweg om zijn eigen pen. De twee bewegingen tellen op.",
  alt: "Een horizontale as met een rechtopstaande as erboven. Het kegeltandwiel van de rechtopstaande as drijft twee kegeltandwielen op de lange as aan. Links draagt een rechthoekig frame op de lange as een kegeltandwiel op een pen, dat in een kegeltandwiel aan elke kant ervan grijpt.",
  parts: {
    top: { name: "Aandrijfas", note: "De rechtopstaande as met een handwiel. Zijn tandwiel drijft twee tandwielen eronder aan, een aan elke kant, zodat die twee tegengesteld draaien." },
    main: { name: "Aangedreven as", note: "De lange horizontale as, aangedreven door de rechtopstaande. Het rechter tandwiel onder de aandrijfas zit eraan vast, dus draait even snel als de aandrijfas." },
    hollow: { name: "Holle as", note: "Een buis die los om de aangedreven as draait, de andere kant op. Hij heeft aan elk uiteinde een tandwiel." },
    frame: { name: "Frame", note: "Vast aan de aangedreven as door de pen waarop het middelste tandwiel draait. Het draagt het middelste tandwiel rond de as." },
    middle: { name: "Middelste tandwiel", note: "Draait op een pen in het frame. Het wordt tegelijk door het frame meegenomen en door het tandwiel van de holle as rondgedraaid." },
    end: { name: "Eindtandwiel", note: "Draait los op de aangedreven as en wordt aangedreven door het middelste tandwiel. Kijk naar het rode merkteken op het uiteinde van zijn buis om zijn omwentelingen te tellen." }
  },
  controls: { hollow: { label: "Holle as", options: { in: "Op zijn plaats", out: "Eruit, middelste wiel vastgehouden" } } },
  readouts: { top: "Aandrijving", main: "Aangedreven", end: "Eind" },
  how: [
    "Draai de aandrijfas. Zijn tandwiel drijft twee tandwielen op de aangedreven as aan, een aan elke kant, dus ze draaien tegengesteld. Het rechter zit vast aan de aangedreven as. Het linker zit op een holle as die los om de aangedreven as draait.",
    "Het frame zit vast aan de aangedreven as en neemt het middelste tandwiel mee rond. Dat alleen zou het eindtandwiel voor elke omwenteling van de aandrijfas één keer rondnemen. Maar de holle as draait de andere kant op, dus zijn tandwiel laat ook het middelste tandwiel op zijn pen draaien. Die draaiing laat het eindtandwiel nog twee keer draaien.",
    "Dus maakt het eindtandwiel drie omwentelingen voor elke omwenteling van de aandrijfas. Haal de holle as eruit en houd het middelste tandwiel vast, en het eindtandwiel gaat alleen met het frame mee rond. Probeer beide en vergelijk de aanduidingen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown zegt dat het eindtandwiel twee keer draait voor elke omwenteling van de aandrijfas. Als je de tandwielen volgt, kom je op drie omwentelingen: een met het frame en twee van de draaiing van het middelste tandwiel. Het draait dus twee keer zo snel als het frame dat het draagt, en drie keer zo snel als de assen. De lagers, de standaard, de pen door de aangedreven as, het handwiel en het aantal tanden zijn verzonnen.",
  text: "Dit mechanisme is ontworpen om de snelheid te verdubbelen met tandwielen van gelijke middellijn en gelijk aantal tanden, een resultaat dat ooit algemeen voor onmogelijk werd gehouden. Er worden zes kegeltandwielen gebruikt. Het tandwiel op de as B grijpt in twee andere, een op de as F en het andere op dezelfde holle as met C, die los om F draait. Het tandwiel D wordt gedragen door het frame A, dat, vast op de as F, gedwongen wordt te draaien en dus D met zich meeneemt. E zit los op de as F en grijpt in D. Stel nu dat de twee tandwielen op de holle as C werden verwijderd en D werd belet om om zijn as te draaien. Eén omwenteling van het tandwiel op B zou dan ook het frame A één omwenteling laten maken, en omdat dit frame het tandwiel D meeneemt, dat in E grijpt, zou aan E één omwenteling worden gegeven. Maar als de tandwielen op de holle as C weer werden aangebracht, zou D tijdens de ene omwenteling van B ook een omwenteling om zijn as krijgen, en zo twee omwentelingen van E veroorzaken."
});
