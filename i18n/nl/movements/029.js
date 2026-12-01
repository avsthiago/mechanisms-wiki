M507.tr(29, {
  title: "Spiraalschijfwiel",
  lede: "Een schijf met een verhoogde spiraal op zijn vlak laat een tandwiel op een haakse as draaien. Bij elke omwenteling van de schijf gaat het tandwiel precies één tand verder. Zo laat je makkelijk een snelle as een heel langzame aandrijven.",
  alt: "Een grote staande schijf met een verhoogde spiraalrib op zijn voorvlak. Een tandwiel op een staande as staat rechts voor de schijf, met zijn onderste tanden in de spiraal.",
  parts: {
    disc: { name: "Schijf", note: "Het aandrijfwiel. Het draait op een as die recht naar jou wijst." },
    thread: { name: "Spiraaldraad", note: "Een verhoogde rib die vanuit het midden naar buiten kronkelt. Waar hij langs het tandwiel komt, kruipt hij naar buiten als de schijf draait, en duwt een tand verder." },
    gear: { name: "Tandwiel", note: "Een gewoon tandwiel. Een van zijn tanden zit in de spiraal. Kijk hoe de rode tand per omwenteling van de schijf een stap verder gaat." },
    shaft: { name: "Aangedreven as", note: "De langzame as die het tandwiel laat draaien. Ze staat rechtop, haaks op de as van de schijf." }
  },
  controls: { n: { label: "Grootte van het tandwiel", options: { "12": "Klein", "20": "Middel", "30": "Groot" } } },
  readouts: { d: "Schijf", g: "Tandwiel" },
  how: [
    "Kijk naar de plek waar de spiraal onder het tandwiel doorgaat. Als de schijf draait, schuift de rib daar naar buiten, weg van het midden. Hij duwt de tand ervoor, dus het tandwiel draait langzaam.",
    "De rib is een spiraal, dus in één omwenteling van de schijf gaat hij naar buiten met de afstand tussen twee windingen. Die afstand is gelijk aan de afstand tussen twee tanden. Eén omwenteling van de schijf zet het tandwiel dus één tand verder. Als de rib zijn buitenste uiteinde bereikt, is zijn binnenste uiteinde al rondgekomen om de volgende tand te pakken.",
    "Een tandwiel met meer tanden heeft meer omwentelingen van de schijf nodig om helemaal rond te gaan. Probeer het kleine tandwiel, dan het grote. Vergelijk hoeveel omwentelingen van de schijf elk nodig heeft voor één omwenteling van het tandwiel."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Net als in de tekening maakt de spiraal iets meer dan een omloop, dus zijn twee uiteinden overlappen waar een tand wordt doorgegeven aan de volgende. De standaard, de lagers, de groottes en het aantal tanden zijn verzonnen. Brown toont één tandwiel; de andere twee groottes zijn toegevoegd ter vergelijking.",
  values: { " turns": " keer" },
  text: "Overbrenging van draaiende beweging van de ene as naar een andere die er haaks op staat. Het spiraaldraad van het schijfwiel drijft het rechte tandwiel aan en verplaatst het bij elke omwenteling over de afstand van één tand."
});
