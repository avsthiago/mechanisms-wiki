M507.tr(242, {
  title: "Bandrem",
  lede: "Een band ligt om een wiel en een hefboom trekt hem strak. Hoe harder je aan de hefboom trekt, hoe steviger de band grijpt en hoe langzamer het wiel draait. Kranen gebruiken dit om een zware last vast te houden die naar beneden loopt.",
  alt: "Een groot wiel op een korte as met een platte band om de rand. De twee uiteinden van de band zitten met pennen aan een hefboom vast die naar rechts uitsteekt. Een rode streep markeert het wiel.",
  parts: {
    wheel: { name: "Remwiel", note: "Het wiel dat afgeremd moet worden. Kijk naar de rode streep om te zien hoe snel het draait." },
    strap: { name: "Band", note: "Een platte strook om het wiel. Als hij strak wordt getrokken, wrijft hij over de rand en remt het wiel af." },
    lever: { name: "Hefboom", note: "Draait om een vaste pen. Beide uiteinden van de band zitten er vlak bij die pen aan vast." }
  },
  controls: { pull: { label: "Trek aan de hefboom", presets: { 0: "Loslaten", 30: "Licht", 75: "Hard" } } },
  speed: { label: "Snelheid van het wiel met losse band", unit: "tpm" },
  readouts: { w: "Wiel", t: "Trek in de band" },
  how: [
    "Het wiel draait en de band ligt eromheen. De band heeft twee uiteinden. Beide zitten aan de hefboom vast, aan weerszijden van de pen van de hefboom. Als je het uiteinde van de hefboom omlaag trekt, draait de hefboom om zijn pen.",
    "Door te draaien beweegt de hefboom de twee pennen zo dat de band te kort wordt voor de lus die hij moet maken. Hij knijpt het wiel dicht. De wrijving tussen band en rand houdt het wiel tegen. Harder trekken geeft een steviger greep.",
    "Probeer Loslaten, dan Licht en dan Hard. Bij een lichte trek gaat het wiel alleen langzamer. Bij een harde trek stopt het. Laat weer los en het gaat sneller draaien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat alleen het wiel, de band en de hefboom zien. De standaard, de pen waar de hefboom op draait, de as en de maten zijn verzonnen. Er moet iets zijn dat het wiel rond duwt, dus geeft het model het een constante duw, zoals een last die naar beneden loopt. Hoe het wiel afremt is een eenvoudige schatting, geen meting.",
  values: { " rpm": " tpm" },
  text: "Een rem die wordt gebruikt in kranen en hijsmachines. Door het uiteinde van de hefboom omlaag te trekken, worden de uiteinden van de remband naar elkaar toe getrokken en wordt de band strak om het remwiel gespannen."
});
