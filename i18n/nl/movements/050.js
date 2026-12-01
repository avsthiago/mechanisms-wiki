M507.tr(50, {
  title: "Dubbele kruiskoppeling",
  lede: "Twee kruiskoppelingen met een korte schakel ertussen voeren de draaiing om twee bochten. Eén koppeling alleen laat de tweede as bij elke omwenteling sneller en langzamer gaan. De tweede koppeling maakt dat ongedaan, dus de laatste as draait even gelijkmatig als de eerste.",
  alt: "Twee assen lopen schuin naar beneden naar links en rechts, als een dak. Elk verbreedt tot een vork van brede platte band, open aan het verre uiteinde. Ertussen ligt een platte schakel in de vorm van een bril, met twee ringen die open staan naar de assen. Een zwaar plat kruis met vier brede uiteinden zit in elke koppeling vastgepend, aan de uiteinden van een asvork en een ring van de schakel. Elke as eindigt in een klein lager op een paal en draagt een rode wijzer.",
  parts: {
    drive: { name: "Aandrijfas", note: "Draait met een vaste snelheid. Zijn vork zit met pennen aan twee uiteinden van het eerste kruis. Kijk naar zijn rode wijzer." },
    driven: { name: "Aangedreven as", note: "Zijn vork zit met pennen aan twee uiteinden van het tweede kruis. Kijk naar zijn rode wijzer en vergelijk hem met die op de aandrijfas." },
    link: { name: "Middelste schakel", note: "Twee vorken van platte band in één stuk gemaakt, als een bril met de buitenkanten open gelaten. Ze gaat bij elke omwenteling twee keer sneller en twee keer langzamer." },
    cross: { name: "Kruisen", note: "Elk kruis is een plat stuk met vier brede uiteinden. Twee uiteinden zitten met pennen in de schakel en twee in de vork van een as." }
  },
  controls: {
    bend: { label: "Knik bij elke koppeling", presets: { 0: "Recht", 20: "Een beetje geknikt", 40: "Zoals getekend" } },
    twist: { label: "Vorken van de middelste schakel", options: { line: "Op één lijn", quarter: "Een kwartslag gedraaid" } }
  },
  readouts: { in: "Aandrijving", mid: "Midden", out: "Aangedreven" },
  how: [
    "De linker as draait de middelste schakel via het eerste kruis. De schakel draait de rechter as via het tweede kruis. Elke vork kan wippen op zijn paar pennen, dus de lijn van de assen kan bij beide koppelingen knikken.",
    "Een geknikte koppeling geeft de draaiing niet gelijkmatig door. Kijk naar de aanduiding Midden. De schakel loopt twee keer per omwenteling sneller dan de aandrijfas, en twee keer langzamer. Maar de tweede koppeling is net zo geknikt en doet hetzelfde omgekeerd. Elke keer dat de schakel versnelt, vertraagt de tweede koppeling de draaiing weer met hetzelfde bedrag. Dus draait de aangedreven as gelijkmatig.",
    "Dit werkt alleen als de twee vorken van de schakel plat op één lijn liggen. Probeer Een kwartslag gedraaid en kijk naar de aanduiding Aangedreven. Nu telt de tweede koppeling op bij de schommeling in plaats van ze weg te nemen. Probeer dan Recht en Zoals getekend met de vorken op één lijn."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont alleen de twee asuiteinden, de middelste schakel en de twee kruisen. De platte staven met een pen aan elk uiteinde die over de voorkant van zijn tekening lopen, worden hier gelezen als armen van de kruisen, van voren gezien. De lagers, palen en voet, de rode wijzers en alle maten zijn verzonnen. De knikschuif en de keuze om één vork van de schakel een kwartslag te draaien zijn toegevoegd om te laten zien waarom de vorken op één lijn staan.",
  values: {},
  text: "Twee soorten kruiskoppelingen."
});
