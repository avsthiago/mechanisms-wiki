M507.tr(235, {
  title: "Tipnok-arm en palrad",
  lede: "Een lange arm zwaait op en neer. Een scharnierend haakje aan het uiteinde, een tipnok genoemd, pakt een punt van een sterrad en duwt het rond als de arm stijgt. Op de terugweg klapt het haakje uit de weg. Zo draait het wiel altijd maar één kant op.",
  alt: "Een sterrad met zes scherpe punten. Rechtsonder ligt een lange arm bijna horizontaal, scharnierend aan zijn rechteruiteinde. Een puntig haakje is scharnierend aan het linkeruiteinde van de arm bevestigd en helt omhoog naar de ster. Een kleine schroefveer onder de arm verbindt de staart van het haakje met de arm. Een gebogen vinger hangt aan een pen boven de ster en rust tussen twee punten aan de linkerkant.",
  parts: {
    wheel: { name: "Sterrad", note: "Een wiel met zes scherpe punten, als een ster. Het wordt punt voor punt rondgeduwd. Kijk naar het rode merkteken op het vlak." },
    arm: { name: "Zwaaiende arm", note: "Een lange staaf die scharniert aan zijn rechteruiteinde. Hij zwaait op en neer en draagt de tipnok." },
    tappet: { name: "Tipnok", note: "Een puntig haakje dat aan de arm scharniert. Bij het omhoog gaan duwt zijn punt de ster rond. Bij het omlaag gaan klapt hij in en glijdt over de volgende punt. Kijk ernaar." },
    click: { name: "Houdvinger", note: "Een gebogen vinger op een vaste pen, rustend tussen twee punten van de ster. Hij laat de ster vooruit draaien en houdt hem tegen als hij terug wil." },
    spring: { name: "Kleine veer", note: "Een schroefveer van de staart van de tipnok naar de arm. Hij houdt de tipnok tegen een aanslagpen en rekt uit als de tipnok inklapt." }
  },
  controls: { swing: { label: "Zwaai van de arm", unit: "°", presets: { 8: "Klein", 26: "Middel", 40: "Wijd" } } },
  speed: { label: "Zwaaien", unit: " per min" },
  readouts: { arm: "Arm", wheel: "Wiel", teeth: "Verder gegaan" },
  how: [
    "De lange arm zwaait omhoog en dan omlaag. Een puntig haakje, de tipnok, scharniert aan zijn linkeruiteinde en helt omhoog naar de ster. Een kleine veer onder de arm houdt het haakje tegen een aanslagpen.",
    "Bij het omhoog gaan raakt de punt van het haakje de onderkant van een punt van de ster. De aanslagpen laat het haakje niet toegeven, dus het duwt de ster rond. Bij het omlaag gaan raakt het haakje de bovenkant van de volgende punt. Nu kan het wel toegeven. Het klapt naar buiten, glijdt om de punt en de veer trekt het terug. Een gebogen vinger op een vaste pen houdt de ster tegen als hij terug wil.",
    "Probeer de kleine zwaai. Het haakje bereikt de ster nooit, dus de ster beweegt niet. Probeer dan Middel en Wijd. De ster gaat bij elke zwaai één punt verder, omdat het haakje een punt loslaat zodra het hem uit zijn baan heeft geduwd."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekent de tipnok langs de arm liggend. Hier helt hij omhoog vanaf het uiteinde van de arm, zodat zijn punt bij het inklappen van de ster weg zwaait. Brown toont de veer als een dun gekruld draadje. Hier is het een schroefveer. De aanslagpen voor de tipnok, de plaat erachter, de pennen, de maten en de precieze vormen van het haakje en de vinger zijn verzonnen. Brown zegt niet wat de gebogen vinger is. Hier is het een houdvinger die door zijn eigen gewicht op de ster rust.",
  values: { " point": " punt", " points": " punten" },
  text: "De slingerende beweging van de tipnok-arm geeft het palrad een onderbroken draaiende beweging. De kleine veer onderaan de tipnok-arm houdt de tipnok in de stand die in de tekening is getoond terwijl de arm stijgt, maar laat hem bij de terugbeweging langs de tanden gaan."
});
