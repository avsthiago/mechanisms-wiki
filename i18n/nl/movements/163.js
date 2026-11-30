M507.tr(163, {
  title: "Regulateur voor een waterrad met riem",
  lede: "Twee zware ballen draaien rond op een opstaande as. Als de as sneller gaat, zwaaien de ballen naar buiten en schuiven ze een riem naar een lagere katrol. Als hij langzamer gaat, gaat de riem naar een hogere katrol. Een trommel op de schuifas wordt de ene kant op gedraaid, blijft stilstaan of wordt de andere kant op gedraaid, om de waterschuif te sluiten of te openen.",
  alt: "Een opstaande spil met twee grote ronde ballen aan gelede armen, die een ruit vormen. Onder de ballen schuift een huls over de spil. Een kraag onder de huls is verbonden met een gebogen hefboom. De lange arm van de hefboom reikt naar rechts en houdt een stang vast die eindigt in een vork om een riem. Drie katrollen zitten op de spil onder een tafel. De riem loopt van de katrollen naar een hoge trommel op een tweede opstaande as.",
  parts: {
    drive: { name: "Spil, armen en vaste katrollen", note: "De machine draait de spil. De armen scharnieren eraan. De bovenste en onderste katrol zitten eraan vast, dus ze draaien altijd mee." },
    balls: { name: "Ballen", note: "Ze worden naar buiten geslingerd als de spil draait. Kijk hoe ver ze zwaaien als je de snelheid verandert." },
    lever: { name: "Huls, kraag en gebogen hefboom", note: "De huls stijgt als de ballen naar buiten zwaaien. De kraag eronder draait niet mee. Hij tilt het ene uiteinde van de gebogen hefboom op en het andere uiteinde gaat omlaag." },
    loose: { name: "Losse katrol", note: "De middelste katrol draait vrij op de spil. Als de riem erop ligt, draait hij alleen rond en wordt er niets aangedreven." },
    belt: { name: "Riem en vork", note: "De riem draagt de draaiing over naar de schuifas. De vork, die aan de hefboom hangt, schuift de riem omhoog of omlaag langs de katrollen." },
    out: { name: "Schuifas", note: "Een hoge trommel op een opstaande as. Hij draait de ene kant op, stopt of draait de andere kant op. Hij zou de waterschuif bedienen." }
  },
  readouts: { ang: "Ballen naar buiten", g: "Schuifas" },
  speed: { label: "Snelheid van de machine", unit: " tpm" },
  how: [
    "De ballen hangen aan armen aan de spil. Als de spil draait, worden de ballen naar buiten geslingerd. Hoe sneller hij draait, hoe verder ze zwaaien en hoe hoger de huls over de spil omhoog schuift.",
    "Een kraag onder de huls tilt het ene uiteinde van een gebogen hefboom op. Het andere uiteinde zakt en duwt de riem omlaag op de onderste katrol. De riem laat de schuifas dan de ene kant op draaien. De middelste katrol is los, dus de riem erop drijft niets aan. Op de bovenste katrol is de riem gekruist, dus de schuifas draait de andere kant op.",
    "Een kleine verandering van snelheid is genoeg, dus schuif hem langzaam van laag naar hoog. Kijk naar de ballen, dan naar de riem, dan naar de schuifas. Een minteken betekent dat de schuifas de andere kant op draait. Pauzeer om te zien hoe de ballen zakken."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. De afmetingen, de tafel en het frame, de lagers, de aanslagen die de armen begrenzen, de breedtes van de katrollen en de hele schuifas zijn verzonnen. Brown tekent het verre uiteinde van de riem niet, dus er is een trommel toegevoegd. De riem is gekruist getekend als hij op de bovenste katrol ligt, zodat de schuifas van richting verandert. De gewichten van de ballen en de huls zijn zo gekozen dat de riem bij een middelmatige snelheid op de losse katrol rust. De schuif en zijn tandwieloverbrenging zijn weggelaten.",
  values: { " rpm": " tpm" },
  text: "Nog een inrichting voor een regulateur van een waterrad. Hierbij regelt de regulateur de schuif of sluis door middel van de gekromde hefboom, die op de riem of band werkt op de volgende manier: De riem loopt over een van drie katrollen, waarvan de middelste los op de spil van de regulateur zit en de bovenste en onderste vast. Als de regulateur met de juiste snelheid draait, ligt de riem op de losse katrol, zoals getekend; maar als de snelheid toeneemt, wordt de riem op de onderste katrol geworpen en werkt daardoor op geschikte tandwielen om de sluis op te tillen en de watertoevoer te verminderen. Een vermindering van de snelheid van de regulateur brengt de riem op de bovenste katrol, die op tandwielen werkt die een tegengesteld effect op de schuif of sluis teweegbrengen."
});
