M507.tr(485, {
  title: "Gewone windmolen",
  lede: "De wind waait recht op de molen af, en toch draaien de wieken rond. Dat kan omdat elke wiek schuin is gezet.",
  alt: "Torenmolen met vier raatwieken op een horizontale as. Strepen laten de wind zien die op de voorkant van de wieken blaast.",
  parts: {
    sails: { name: "Wieken", note: "Vier houten frames bedekt met doek. Elk is een beetje gedraaid, zoals een ventilatorblad." },
    shaft: { name: "Bovenas", note: "Draait mee met de wieken. In de molen zou hij de machines aandrijven." },
    tower: { name: "Toren en kap", note: "Houden de wieken omhoog, met hun gezicht in de wind." }
  },
  controls: { angle: { label: "Hoek van de wieken", presets: { "0": "Vlak tegen de wind", "20": "Gebruikelijk", "45": "Sterkste duw", "90": "Op zijn kant" } } },
  readouts: { w: "Wind", a: "Hoek van de wieken", r: "Wieken" },
  speed: { label: "Wind", unit: " van 30" },
  how: [
    "De wind waait recht op de voorkant van de molen. Als de wieken platte planken waren die naar de wind wijzen, zou hij de molen alleen naar achteren duwen. Er zou niets draaien.",
    "Daarom is elke wiek een beetje gedraaid. Nu raakt de wind hem schuin en glijdt hij opzij weg. Terwijl de wind de ene kant op glijdt, duwt hij de wiek de andere kant op. Alle vier de wieken zijn op dezelfde manier gedraaid, dus ze worden allemaal dezelfde kant op rondgeduwd.",
    "Probeer de schuif. Bij 0 graden staan de wieken vlak tegen de wind en draait er niets. Bij 90 graden staan ze op hun kant en glipt de wind erlangs. Daartussen draaien ze."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De snelheid volgt een eenvoudige regel die bij 45 graden het hoogst is. Echte wieken staan onder een kleinere hoek, omdat een wiek die al beweegt de wind anders ontmoet.",
  values: {},
  text: "Gewone windmolen, die laat zien hoe door de directe werking van de wind op de schuine wieken een cirkelvormige beweging ontstaat."
});
