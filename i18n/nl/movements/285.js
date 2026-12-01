M507.tr(285, {
  title: "Losse kop van een draaibank",
  lede: "Dit is de schuivende kop van een draaibank. Draai aan het handwiel en er draait een schroef in. De schroef duwt de spil met zijn puntige centreerpunt naar binnen of naar buiten. De punt houdt het uiteinde van het werkstuk vast.",
  alt: "De losse kop van een draaibank, opengesneden. Een handwiel rechts laat een lange schroef draaien. De schroef loopt in een holle spil met een puntige centreerpunt aan het linkeruiteinde.",
  parts: {
    wheel: { name: "Handwiel", note: "Hieraan draai je met het handvat. Het zit vast aan de schroef, dus de schroef draait mee." },
    screw: { name: "Schroef", note: "Een lange schroef die ter plekke draait en niet kan schuiven. Zijn draad trekt aan de moer in de spil." },
    spindle: { name: "Spil", note: "Een holle buis met een moer in het binnenste uiteinde. Hij kan niet draaien, dus de moer laat hem langs de schroef schuiven." },
    centre: { name: "Centreerpunt", note: "De kegel aan het eind van de spil. Hij houdt het werkstuk vast. Kijk hoe hij naar buiten en naar binnen beweegt." }
  },
  controls: { dir: { label: "Draai het wiel", options: { out: "Naar buiten", in: "Naar binnen" } } },
  speed: { label: "Snelheid van het handwiel", unit: " tpm" },
  closed: "Gietstuk",
  readouts: { t: "Omwentelingen", s: "Punt naar buiten" },
  how: [
    "Het handwiel zit vast aan een schroef. De schroef kan draaien maar niet schuiven. De spil is een holle buis met een moer in het binnenste uiteinde en de moer grijpt in de draad van de schroef.",
    "De spil wordt zo vastgehouden dat hij niet kan draaien. Dus als de schroef draait, moet de moer eroverheen schuiven en schuift de hele spil mee. Een omwenteling van het wiel verplaatst de spil maar een klein, vast stukje. Daarom kun je de centreerpunt heel nauwkeurig instellen.",
    "Kies naar buiten en kijk hoe de rode centreerpunt naar buiten beweegt. Kies dan naar binnen. De spil stopt aan elk uiteinde van zijn baan, dus het wiel stopt ook. Kies Gesloten om de losse kop te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De voorste helft van het gietstuk is weggesneden zodat je erin kunt kijken, zoals op de plaat. De klem bovenop en de klembout eronder zijn getekend maar bewegen niet. Het bed, de manier waarop de spil wordt tegengehouden om te draaien, de spaken van het handwiel en alle maten zijn verzonnen.",
  values: { " turns": " omwentelingen", " mm": " mm" },
  text: "De losse kop van een draaibank. Door het wiel naar rechts te draaien wordt beweging doorgegeven aan de schroef, die een rechtlijnige beweging van de spil veroorzaakt, in welks uiteinde de centreerpunt is bevestigd."
});
