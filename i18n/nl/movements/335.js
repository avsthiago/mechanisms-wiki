M507.tr(335, {
  title: "Parallelbeweging van een balansmachine",
  lede: "Het uiteinde van een schommelende balans beweegt langs een boog, maar een zuigerstang moet recht omhoog en omlaag gaan. Dit stel schakels verbindt die twee. Het maakt van de boog een lijn die bijna recht is.",
  alt: "Het uiteinde van een schommelende balans met twee korte schakels eraan en een staaf die hun onderste uiteinden verbindt. Een lange stang loopt van een vaste pen links naar de achterhoek. De zuigerstang hangt aan de voorhoek in een doorzichtige cilinder.",
  parts: {
    beam: { name: "Balans", note: "Een zware staaf die schommelt op een pen vlak bij het midden. Het uiteinde beweegt langs een boog, niet langs een rechte lijn." },
    links: { name: "Parallelle schakels", note: "Twee schakels hangen aan de balans en een korte staaf verbindt hun onderste uiteinden. Samen met de balans vormen ze een doos waarvan de overstaande zijden altijd evenwijdig blijven." },
    radius: { name: "Straalstang", note: "Een stang die om een vaste pen zwaait. Hij houdt de achterhoek van de doos vast, zodat die hoek de boog van de balans niet volgt." },
    rod: { name: "Zuigerstang", note: "Vastgepend aan de voorhoek van de doos en verbonden met de zuiger. Kijk hoe zijn rode spoor recht blijft." }
  },
  controls: { swing: { label: "Zwaai van de balans", presets: { 10: "Kort", 20: "Gewoon", 25: "Lang" } } },
  readouts: { beam: "Balans", off: "Afwijking van de lijn", worst: "Grootste" },
  closed: "Cilinder",
  how: [
    "Kijk naar het uiteinde van de balans. Het zwaait omhoog en omlaag langs een deel van een cirkel en zijn grijze spoor is krom. Kijk nu naar de rode zuigerstang. Zijn spoor is een rechte lijn.",
    "Kijk naar de achterste schakel, die het dichtst bij het midden van de balans zit. Zijn top wordt meegevoerd langs de boog van de balans, die de ene kant op buigt. Zijn onderkant wordt vastgehouden door de straalstang, waarvan de boog de andere kant op buigt. Een punt halverwege die schakel beweegt bijna recht. De doos van schakels kopieert de beweging van dat punt naar de zuigerstang, maar dan groter.",
    "Geen enkel stel stangen kan op deze manier een volmaakt rechte lijn maken. De aanwijzing Afwijking van de lijn laat zien hoe ver de stang zijwaarts afwijkt, in millimeters. Probeer een korte zwaai, dan een lange, en vergelijk de grootste fout. Kies Gesloten om de cilinder te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont alleen het uiteinde van de balans en de schakels. De rest van de helft van de balans, zijn pilaar, de paal voor de vaste pen, de cilinder en de vloer zijn toegevoegd zodat het blijft staan. De schakels zijn alleen aan de voorkant van de balans getekend. Echte machines hadden een paar, aan elke kant één. De lengtes zijn van de tekening gemeten. Daarna is de achterste schakel een klein stukje verplaatst zodat de lijn zo recht mogelijk wordt. De balans wordt gelijkmatig heen en weer bewogen, zoals een kruk en vliegwiel dat zouden doen.",
  text: "Een parallelbeweging die vaak wordt gebruikt voor vaste balansmachines."
});
