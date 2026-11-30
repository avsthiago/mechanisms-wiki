M507.tr(70, {
  title: "Tikker en pennen met een vergrendelende rand",
  lede: "Een wiel dat de hele tijd draait, brengt een tweede wiel bij elke omwenteling één kleine stap verder. Tussen de stappen vergrendelt een rand op het aandrijfwiel het tweede wiel, zodat het niet kan wegdrijven. Tellers gebruiken zulke stappen.",
  alt: "Twee schijven op een rechtopstaande plaat. De rechterschijf zit voor de linker en overlapt hem. De rechterschijf is doorzichtig en laat een verhoogde rand en een korte arm op zijn achterkant zien. De linkerschijf heeft een ring van korte pennen, en één pen zit tegen de buitenkant van de rand.",
  parts: {
    drive: { name: "Aandrijfwiel", note: "Het draait de hele tijd. Het is doorzichtig getekend, zodat je de rand en de arm op zijn achterkant ziet." },
    studs: { name: "Pennenwiel", note: "Een schijf met korte pennen die uit zijn voorkant steken. Hij beweegt één pen tegelijk. Kijk naar de rode pen." },
    tappet: { name: "Tikkerarm", note: "Vast op de achterkant van het aandrijfwiel. Eén keer per omwenteling pakt hij een pen en duwt die verder. Zo'n arm heet een tikker." },
    rim: { name: "Rand", note: "Een verhoogde ring op de achterkant van het aandrijfwiel. Een pen die op zijn buitenkant rust, kan niet bewegen, dus het pennenwiel is vergrendeld. Een opening in de rand laat een pen door." }
  },
  controls: { n: { label: "Pennen op het wiel" } },
  readouts: { t: "Aandrijver", s: "Pennenwiel" },
  how: [
    "Het aandrijfwiel draait de hele tijd. Eén keer per omwenteling veegt de arm op zijn achterkant langs het pennenwiel. Hij pakt een pen en duwt die omlaag. Daardoor gaat het pennenwiel precies één pen verder.",
    "De rest van de tijd rust een pen tegen de buitenkant van de rand. Het pennenwiel kan niet draaien, want die pen zou in de rand moeten gaan. De opening in de rand zit recht voor de arm. Het pennenwiel is dus alleen vrij terwijl de arm duwt. De pen gaat door de opening naar binnen en komt er door dezelfde opening weer uit.",
    "Het pennenwiel heeft dus evenveel omwentelingen van de aandrijver nodig als het pennen heeft om één keer rond te gaan. Probeer 8 pennen, dan 12, en kijk hoe de rand groter of kleiner wordt om te passen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown geeft geen afmetingen, dus de afmetingen van de wielen, de rand, de opening en de arm, en de rechtopstaande plaat die ze draagt zijn verzonnen. Het aandrijfwiel is hier doorzichtig, omdat Brown de rand met stippellijnen tekent. De keuze van 8 of 12 pennen is toegevoegd om te laten zien wat dat verandert.",
  values: { " turn": " omwenteling", " turns": " omwentelingen", " stud": " pen", " studs": " pennen" },
  text: "Het aandrijfwiel, C, heeft een rand, getoond met een stippellijn, waarvan de buitenkant dient als steun en stop voor de pennen op het andere wiel, A, wanneer de tikker, B, geen contact heeft met de pennen. Een opening in deze rand laat één pen naar binnen en een andere naar buiten gaan. De tikker staat tegenover het midden van deze opening."
});
