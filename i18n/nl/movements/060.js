M507.tr(60, {
  title: "Twee snelheden door riemen",
  lede: "Twee riemen van twee trommels kunnen een as met twee snelheden laten draaien. Eén schuivende staaf verplaatst beide riemen tegelijk. Steeds drijft maar één riem aan, terwijl de andere op een losse katrol loopt.",
  alt: "Een bovenste as draagt links een grote trommel en rechts een kleine trommel. Elke trommel drijft een riem aan naar beneden naar een paar katrollen op een lagere as. In elk paar is de buitenste katrol los en de binnenste vast. Een staaf met twee vorken houdt beide riemen vast.",
  parts: {
    drive: { name: "Trommels", note: "Een grote en een kleine trommel, vast op de bovenste as, gedraaid door een motor. Ze draaien altijd samen met dezelfde snelheid." },
    out: { name: "Onderste as", note: "Draagt de twee binnenste katrollen, die eraan vastzitten. Zijn snelheid hangt af van welke riem op zijn vaste katrol ligt." },
    belt: { name: "Riemen, vork en losse katrollen", note: "Eén staaf met twee vorken verplaatst beide riemen tegelijk. De twee buitenste katrollen zijn los. Een riem op een van die twee laat haar alleen draaien." }
  },
  controls: { speed: { label: "Snelheid", options: { slow: "Langzaam", fast: "Snel" } } },
  readouts: { d: "Trommels", l: "Onderste as" },
  how: [
    "De bovenste as draagt een grote trommel en een kleine trommel. Elke trommel heeft zijn eigen riem naar beneden naar een paar katrollen. In elk paar is de buitenste katrol los en de binnenste vast aan de onderste as.",
    "Een riem beweegt de rand van zijn katrol even snel als de rand van zijn trommel. De kleine trommel drijft een grote katrol aan, dus draait de onderste as langzamer dan de trommels. De grote trommel drijft een katrol van dezelfde grootte aan, dus houdt de onderste as de trommels bij.",
    "Om de snelheid te veranderen, gaan beide riemen één katrol naar rechts. De ene riem komt van zijn vaste katrol af terwijl de andere erop komt, dus ze werken elkaar nooit tegen. Probeer Langzaam, dan Snel, en kijk naar de onderste as."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. De maten, de lagers en het frame zijn verzonnen. Brown toont niet hoe de riemen worden verplaatst. Beide bewegen dezelfde kant op om de snelheid te veranderen, dus hier verplaatst één staaf met twee vorken ze samen.",
  values: {},
  text: "Om twee snelheden over te brengen door middel van riemen. Er zijn vier katrollen op de onderste as, waarvan de twee buitenste los zijn en de twee binnenste vast. De riem links is getoond op zijn losse katrol, die rechts op zijn vaste; er wordt dus een langzame beweging op de onderste as overgebracht. Als de riem rechts op zijn losse katrol wordt gebracht, en die links op zijn vaste katrol, wordt een snellere beweging overgebracht."
});
