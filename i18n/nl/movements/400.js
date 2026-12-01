M507.tr(400, {
  title: "Vierbewegingstransport",
  lede: "Dit schuift de stof stap voor stap onder de naald van een naaimachine door, één steek per keer. Een kleine getande tand komt omhoog, duwt naar voren, zakt en schuift terug. Zijn pad is een doosvorm, die in het rood wordt getekend terwijl hij loopt.",
  alt: "Een lange gevorkte staaf ligt waterpas boven een draaiende as met een nok erop. Een tweede staaf zit in de vork, draait aan het linkeruiteinde en steekt rechts uit met kleine tandjes erop. Aan het linkeruiteinde van de gevorkte staaf zit een spiraalveer. Boven de tandjes ligt een strook stof op een doorzichtige tafel.",
  parts: {
    cam: { name: "Nok", note: "Draait met de as mee. Een verhoogd deel van de rand tilt de transportstaaf op. De schuine kant aan de rechterzijde duwt de gevorkte staaf naar voren." },
    fork: { name: "Gevorkte staaf", note: "Schuift links en rechts in twee geleiders. De nok duwt hem naar rechts en de veer duwt hem terug." },
    feed: { name: "Transportstaaf", note: "Draait in de vork, dus schuift mee en kan ook omhoog kantelen. Hij draagt de getande tand. Kijk naar de rode tand." },
    spring: { name: "Veer", note: "Wordt samengedrukt als de gevorkte staaf naar voren gaat. Hij duwt de staaf terug." },
    cloth: { name: "Stof", note: "Ligt op de tafel. De tanden grijpen de stof van onderaf terwijl ze naar voren gaan." }
  },
  controls: { st: { label: "Steeklengte", options: { long: "Lang", short: "Kort" } } },
  speed: { label: "Snelheid van de as" },
  readouts: { fed: "Stof opgeschoven", st: "Steeklengte" },
  how: [
    "Kijk naar de rode tand. Hij gaat omhoog, naar voren, omlaag en terug, en wacht dan. Dat zijn de vier bewegingen. De rode lijn toont zijn doosvormige pad.",
    "De as draait de nok. Eerst tilt een verhoogd deel van de rand van de nok de transportstaaf op, zodat de tanden door de tafel komen en de stof grijpen. Daarna duwt de schuine kant van de nok de gevorkte staaf naar voren. De transportstaaf gaat mee en neemt de stof één steek mee. Dan is het verhoogde deel voorbij en zakt de transportstaaf door zijn eigen gewicht. Als laatste duwt de veer de gevorkte staaf terug terwijl de tanden onder de stof zijn.",
    "Een moer op de stang bij de veer houdt de gevorkte staaf tegen op de terugweg. Probeer Lang, dan Kort. Bij Kort stopt de staaf eerder, de nok raakt hem later en elke steek is korter."
  ],
  note: "Dit model is nagebouwd naar Brown's beschrijving en tekening. De twee geleiders voor de gevorkte staaf, de lagers, het voetstuk, de tafel en de stof, de aanslagmoer en alle maten en tijden zijn verzonnen. Brown's tekening toont de nok alleen van voren, dus de precieze vorm is onze gok: een verhoogd deel op de rand om te tillen en een schuine kant aan de zijde om te duwen.",
  text: "Vierbewegingstransport (octrooi van A. B. Wilson), gebruikt op de naaimachines van Wheeler & Wilson, Sloat en andere. De staaf, A, is gevorkt en heeft een tweede staaf, B (die de tand of transporteur draagt), scharnierend in de genoemde vork. De staaf, B, wordt opgetild door een radiale uitsteeksel op de nok, C, op hetzelfde moment dat de twee staven naar voren worden gebracht. Een veer zorgt voor de terugslag, en de staaf, B, valt door zijn eigen zwaartekracht omlaag."
});
