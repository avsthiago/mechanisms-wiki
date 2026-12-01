M507.tr(173, {
  title: "Tikwiel en schroef",
  lede: "Een draaiende schijf draagt een schroef met een klein getand wiel op het uiteinde. Een keer per omwenteling stoot het wiel tegen een vaste pen en draait het een tand verder. De schroef draait mee en beweegt een moer een stukje verder naar buiten, zodat de slag van een staaf omwenteling na omwenteling groter wordt. Zijdemachines gebruiken dit om garen gelijkmatig op een spoel te leggen.",
  alt: "Een grote ronde schijf. Een schroef in een frame ligt dwars over de schijf en wijst naar rechtsboven. Een klein getand wiel zit op het schroefuiteinde buiten de schijf, naast een korte vaste pen op een onderstel. Een moer op de schroef draagt een ronde pen. De pen schuift in een opstaande gleuf van een platte staaf met een lange arm naar rechts.",
  parts: {
    disc: { name: "Schijf", note: "De grote schijf, gedraaid door het handvat op de achterkant. Hij draagt de schroef en zijn frame mee rond. De donkere streep laat zien hoe ver hij is gedraaid." },
    screw: { name: "Schroef en tikwiel", note: "Een lange schroef met een klein getand wiel aan het buitenste uiteinde, een tikwiel. Als een tand wordt aangestoten, draaien het wiel en de schroef samen een stukje." },
    nut: { name: "Moer en pen", note: "De moer rijdt op de schroef. Rails houden hem tegen om te draaien, dus hij schuift langs de schroef. De ronde pen erop past in de gleuf van de staaf. Kijk hoe ver de pen van het midden van de schijf is." },
    bar: { name: "Staaf met gleuf", note: "Een platte staaf met een opstaande gleuf. De pen beweegt op en neer in de gleuf en duwt de staaf van links naar rechts. Zijn lange arm is de geleidestang voor de zijde." },
    pin: { name: "Tikpen", note: "Een korte pen op een vast onderstel. Hij beweegt nooit. Het tikwiel passeert hem een keer per omwenteling van de schijf en wordt een tand verder gestoten." }
  },
  controls: { teeth: { label: "Tanden op het tikwiel" } },
  readouts: { disc: "Schijf", screw: "Schroef", stroke: "Slag" },
  how: [
    "De schijf draait rond en draagt de schroef mee. De pen op de moer gaat rond in een cirkel. De staaf met gleuf beweegt alleen van links naar rechts, dus hij kopieert het zijwaartse deel van die cirkel. Hoe breder de cirkel, hoe langer de slag.",
    "Een keer per omwenteling bereikt het tikwiel de vaste pen. Een tand stoot tegen de pen en het wiel wordt een tand verder geduwd. De schroef draait met het wiel mee, en de moer kan niet draaien, dus hij schuift naar buiten langs de schroef. De cirkel wordt bij elke omwenteling een beetje breder. Aan het verre uiteinde wordt de schroef teruggedraaid en begint hij opnieuw.",
    "Probeer 3 tanden, dan 6. Kijk naar de waarde van de slag. Met minder tanden draait elke stoot de schroef verder, dus de slag groeit sneller."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat de schijf zien als een kegeltandwiel en geen frame. De gewone schijf, de naaf en het handvat, de achterplaat, de rails en eindplaten, het onderstel en de pen, de geleider voor de arm, de afmetingen en het aantal tanden zijn verzonnen. De moer is massief, dus zijn binnendraad is niet getekend. De schroef staat op een lijn met het midden van de schijf. Als de moer het verre uiteinde bereikt, draait het model de schroef terug tijdens een omwenteling van de schijf zodat je kunt blijven kijken. De keuze van het aantal tanden is toegevoegd om te laten zien wat het verandert.",
  values: { " turns": " omwentelingen" },
  text: "Een beweging die in zijdemachines wordt gebruikt voor hetzelfde doel als die beschreven in 142. Op de achterkant van een schijf of kegeltandwiel zit een schroef met aan het ene uiteinde een tikwiel. Bij elke omwenteling van de schijf komt het tikwiel in aanraking met een pen of tik, en krijgt zo een onderbroken draaiende beweging. Een pols die aan een moer op de schroef vastzit, gaat in een gleufstaaf aan het uiteinde van de stang die de zijde op de spoelen leidt. Elke omwenteling van de schijf verandert de lengte van de slag van de geleidestang, omdat het tikwiel aan het uiteinde van de schroef de schroef met zich meedraait, en de plaats van de moer op de schroef daardoor verandert."
});
