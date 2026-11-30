M507.tr(222, {
  title: "Excentrisch tandwiel en rondsel aan een schakel",
  lede: "Een rond tandwiel draait op een as die niet in zijn midden zit, dus het wiebelt. Een klein tandwiel, een rondsel, rijdt op een zwaaiende arm en blijft erin grijpen, gehouden door een schakel naar het midden van het wiel. Het rondsel drijft een tweede tandwiel aan dat met wisselende snelheid draait.",
  alt: "Drie rechte tandwielen. Een tandwiel linksboven, een kleiner rondsel rechts ervan, en daaronder een tandwiel waarvan de as naast het midden zit. Een arm verbindt het midden van dat tandwiel met het midden van het rondsel, en een schakel verbindt het midden van het rondsel met het midden van het onderste tandwiel.",
  parts: {
    drive: { name: "Aandrijftandwiel", note: "Het aandrijvende tandwiel. Het is rond, maar zijn as loopt naast het midden, dus zijn midden gaat in een kleine cirkel rond." },
    pinion: { name: "Rondsel", note: "Het kleine tandwiel tussen de andere twee. Het grijpt in beide en geeft de draaiing door aan het aangedreven tandwiel." },
    wheel: { name: "Aangedreven tandwiel", note: "Het tandwiel dat wordt aangedreven. Zijn as beweegt niet. Kijk naar het rode merkteken: het haast zich en blijft achter." },
    arm: { name: "Zwaaiende arm", note: "Hangt aan de as van het aangedreven tandwiel en draagt het rondsel. Hij houdt het rondsel in aangrijping met het aangedreven tandwiel." },
    link: { name: "Schakel", note: "Een staaf van de as van het rondsel naar een pen in het midden van het aandrijftandwiel. Hij houdt het rondsel in aangrijping met dat tandwiel." }
  },
  controls: { off: { label: "As naast het midden", unit: "% van de straal", presets: { 0: "In het midden", 20: "Een beetje", 40: "Zoals getekend" } } },
  readouts: { in: "Aandrijving", out: "Aangedreven" },
  how: [
    "Het aandrijftandwiel is rond, maar zijn as zit niet in het midden. Terwijl het draait, gaat zijn midden in een kleine cirkel rond en komen zijn tanden dichterbij en verder weg. Het rondsel moet volgen. Het rijdt op een arm die zwaait om de as van het aangedreven tandwiel.",
    "Een schakel verbindt het midden van het rondsel met een pen in het midden van het aandrijftandwiel. De schakel verandert nooit van lengte, dus de twee tandwielen blijven altijd op de juiste afstand van elkaar. De tanden kunnen niet te diep gaan of loskomen. Als de verre kant van het tandwiel het rondsel ontmoet, bewegen zijn tanden snel en haast het aangedreven tandwiel zich. Aan de dichte kant blijft het achter.",
    "Verschuif de regelaar voor de as naast het midden. Bij In het midden draait het aangedreven tandwiel met een vaste snelheid. Probeer Een beetje, dan Zoals getekend, en kijk hoe de aanduiding Aangedreven meer uitslaat."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De plaat, de assen, de maten en het aantal tanden zijn verzonnen. De regelaar is toegevoegd. Hij verplaatst de plek van de as in het tandwiel om te laten zien wat de verschuiving doet.",
  text: "Als in plaats van het excentrische wiel dat in de vorige figuur is beschreven, een gewoon recht tandwiel wordt gebruikt dat op een excentrisch draaipunt beweegt, dan zal een eenvoudige schakel die het midden van het wiel verbindt met dat van het rondsel waarmee het in elkaar grijpt, de juiste steek van de tanden op een eenvoudiger wijze handhaven dan de groef."
});
