M507.tr(65, {
  title: "Tikker en pennen met een stophefboom",
  lede: "Een wiel dat de hele tijd draait, brengt een tweede wiel bij elke omwenteling één kleine stap verder. Tussen de stappen is het tweede wiel vergrendeld, zodat het niet kan wegdrijven. Tellers en machines die werk stapsgewijs vooruit voeren, gebruiken dit.",
  alt: "Twee schijven naast elkaar op een rechtopstaande plaat. De linkerschijf draagt een arm die over de voorkant van de rechterschijf veegt, die een ring van korte pennen heeft. Daaronder heeft een hefboom op een pen aan het ene eind een puntige tand tussen twee pennen, en rust hij aan het andere eind tegen de rand van de linkerschijf.",
  parts: {
    drive: { name: "Aandrijfschijf", note: "Hij draait de hele tijd. Een inkeping in zijn rand laat de stophefboom bewegen, maar alleen terwijl de arm duwt." },
    studs: { name: "Pennenwiel", note: "Een schijf met korte pennen die uit zijn voorkant steken. Hij beweegt één pen tegelijk. Kijk naar de rode pen." },
    tappet: { name: "Tikkerarm", note: "Vast op de aandrijfschijf, reikt hij over het pennenwiel. Eén keer per omwenteling pakt hij een pen en duwt die verder. Zo'n arm heet een tikker." },
    lever: { name: "Stophefboom", note: "Hij wipt op een vaste pen. Zijn tand zit tussen twee pennen en vergrendelt het pennenwiel. De rand van de aandrijfschijf houdt hem daar." }
  },
  controls: { n: { label: "Pennen op het wiel" } },
  readouts: { t: "Aandrijver", s: "Pennenwiel" },
  how: [
    "De aandrijfschijf draait de hele tijd. Eén keer per omwenteling veegt zijn arm over het pennenwiel, pakt een pen en duwt die omlaag. Daardoor gaat het pennenwiel precies één pen verder. Dan zwaait de arm weg en stopt het pennenwiel.",
    "Terwijl het pennenwiel wacht, zit de tand van de stophefboom tussen twee pennen. De hefboom kan niet kantelen, omdat zijn andere eind tegen de rand van de aandrijfschijf is gedrukt. Net als de arm begint te duwen, bereikt een inkeping in de rand de hefboom. Een pen duwt de tand omlaag en het andere eind van de hefboom stijgt in de inkeping. Als de inkeping verder gaat, duwt de schuine kant ervan dat eind weer omlaag, en komt de tand weer omhoog voor de volgende pen.",
    "Het pennenwiel heeft dus evenveel omwentelingen van de aandrijver nodig als het pennen heeft om één keer rond te gaan. Probeer 8 pennen, dan 12, en tel de omwentelingen voor één rondje van de rode pen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown geeft geen afmetingen, dus de afmetingen van de schijven, de arm, de inkeping en de hefboom, de vorm van de tand en de rechtopstaande plaat die alles draagt zijn verzonnen. De keuze van 8 of 12 pennen is toegevoegd om te laten zien wat dat verandert.",
  values: { " turn": " omwenteling", " turns": " omwentelingen", " stud": " pen", " studs": " pennen" },
  text: "De linkerschijf of het linkerwiel, C, is het aandrijfwiel, waarop de tikker, A, is vastgemaakt. De andere schijf of het andere wiel, D, heeft een reeks op gelijke afstanden geplaatste pennen die uit zijn voorkant steken. Elke omwenteling van de tikker die op een pen in het wiel D werkt, zorgt ervoor dat dit wiel zich de afstand van één pen verplaatst. Opdat dit niet wordt overschreden, is een hefboomachtige stop aangebracht op een vast middelpunt. Deze stop werkt in een inkeping in wiel C, en op het ogenblik dat tikker A een pen raakt, staat die inkeping tegenover de hefboom. Als wiel D draait, wordt het uiteinde tussen de pennen naar buiten geduwd, en het andere uiteinde komt in de inkeping; maar zodra de tikker de pen verlaat, wordt de hefboom weer omhoog gedwongen voor de volgende pen, en daar vastgehouden doordat de omtrek van C op zijn andere uiteinde drukt."
});
