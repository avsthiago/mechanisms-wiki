M507.tr(71, {
  title: "Tikker en pennen met een binnenste vergrendelrand",
  lede: "Een wiel dat de hele tijd draait, brengt een tweede wiel bij elke omwenteling één kleine stap verder. Tussen de stappen rusten twee pennen tegen de binnenkant van een rand op het aandrijfwiel, zodat het tweede wiel niet kan wegdrijven. Tellers gebruiken zulke stappen.",
  alt: "Twee schijven op een rechtopstaande plaat. De rechterschijf zit voor de linker en overlapt hem. De rechterschijf is doorzichtig en laat een verhoogde ring met twee openingen en een korte arm op zijn achterkant zien. De linkerschijf heeft een ring van korte pennen, en drie ervan zitten binnen de ring.",
  parts: {
    drive: { name: "Aandrijfwiel", note: "Het draait de hele tijd. Het is doorzichtig getekend, zodat je de rand en de arm op zijn achterkant ziet." },
    studs: { name: "Pennenwiel", note: "Een schijf met korte pennen die uit zijn voorkant steken. Hij beweegt één pen tegelijk. Kijk naar de rode pen." },
    tappet: { name: "Tikkerarm", note: "Vast op de achterkant van het aandrijfwiel. Eén keer per omwenteling slaat hij op de middelste pen en duwt die omlaag. Zo'n arm heet een tikker." },
    rim: { name: "Rand", note: "Een verhoogde ring op de achterkant van het aandrijfwiel. Twee pennen rusten tegen zijn binnenkant, dus het pennenwiel is vergrendeld. Twee openingen in de rand laten pennen in en uit." }
  },
  controls: { n: { label: "Pennen op het wiel" } },
  readouts: { t: "Aandrijver", s: "Pennenwiel" },
  how: [
    "Het aandrijfwiel draait de hele tijd. Drie pennen zitten binnen zijn rand. Eén keer per omwenteling slaat de arm op zijn achterkant op de middelste en duwt die omlaag. De pen glijdt langs de arm naar buiten en valt van zijn ronde punt. Dan is het pennenwiel precies één pen verder.",
    "De rest van de tijd rusten de bovenste en onderste pen tegen de binnenkant van de rand. Het pennenwiel kan geen kant op draaien, want een van die pennen zou door de rand naar buiten moeten duwen. De twee openingen in de rand zitten aan weerszijden van de arm. Terwijl de arm duwt, verlaat de onderste pen de rand door de ene opening en komt een nieuwe pen er door de andere in.",
    "Het pennenwiel heeft dus evenveel omwentelingen van de aandrijver nodig als het pennen heeft om één keer rond te gaan. Probeer 8 pennen, dan 12, en kijk hoe de rand groter of kleiner wordt om te passen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown geeft geen afmetingen, dus de afmetingen van de wielen, de rand, de openingen en de arm, en de rechtopstaande plaat die ze draagt zijn verzonnen. Het aandrijfwiel is hier doorzichtig, omdat Brown de rand met stippellijnen tekent. De arm heeft een ronde punt, zodat hij elke pen zachtjes loslaat. Korte tijd, terwijl een opening langs een rustende pen veegt, houdt de rand het wiel maar één kant op vast. De keuze van 8 of 12 pennen is toegevoegd om te laten zien wat dat verandert.",
  values: { " turn": " omwenteling", " turns": " omwentelingen", " stud": " pen", " studs": " pennen" },
  text: "De binnenomtrek (getoond met stippellijnen) van de rand van het aandrijfwiel, B, dient als vergrendeling waartegen twee van de pennen in het wiel C rusten, tot de tikker, A, een van de pennen raakt; de volgende pen eronder gaat dan door de onderste inkeping uit de beschermrand, en een andere pen komt door de bovenste inkeping de rand in."
});
