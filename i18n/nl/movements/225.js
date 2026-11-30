M507.tr(225, {
  title: "Palrad en zwaaiende pal",
  lede: "Een hoge paal schommelt heen en weer op een pen aan zijn voet. Een lange staaf hangt aan zijn top en rust op een getand wiel. Elke keer dat de paal terugschommelt, sleept de staaf het wiel een stukje rond, zodat het schommelen draaien wordt in maar één richting.",
  alt: "Links een getand wiel met schuine tanden. Rechts staat een rechtopstaande paal op een pen in een klein blok op de grond. Een lange, licht gebogen staaf is scharnierend aan de top van de paal bevestigd en reikt naar links over het wiel. Zijn puntige uiteinde rust in een opening tussen twee tanden bovenaan het wiel.",
  parts: {
    wheel: { name: "Palrad", note: "Een wiel met schuine tanden, een palrad genoemd. Het wordt stap voor stap rondgesleept. Kijk naar het rode merkteken op het vlak." },
    post: { name: "Schommelende paal", note: "Een rechtopstaande arm die draait op een pen aan zijn voet. Hij schommelt heen en weer en draagt de staaf aan zijn top." },
    pawl: { name: "Pal", note: "De lange staaf die aan de top van de paal scharniert, een pal genoemd. Zijn puntige uiteinde haakt achter een tand en sleept die mee. Kijk naar de punt." }
  },
  controls: { swing: { label: "Schommeling van de paal", unit: "°", presets: { 3: "Klein", 8: "Middel", 13: "Groot" } } },
  speed: { label: "Schommelingen", unit: " per min" },
  readouts: { post: "Paal", wheel: "Wiel", teeth: "Verder gegaan" },
  how: [
    "De paal draait op een pen aan zijn voet en schommelt heen en weer. De lange staaf, een pal genoemd, scharniert aan zijn top. Zijn eigen gewicht houdt het puntige uiteinde op de tanden van het wiel.",
    "Als de paal naar het wiel toe schommelt, glijdt de punt langs de lange helling van een tand omhoog. Hij gaat over de top en valt in de volgende opening. Als de paal terugschommelt, haakt de punt achter de steile kant van die tand en sleept het wiel mee. Zo draait het wiel maar één kant op, in stappen.",
    "Probeer Klein. De punt glijdt de helling op en terug in dezelfde opening, en het wiel beweegt niet. Probeer dan Middel en daarna Groot, en tel hoeveel tanden het wiel bij elke schommeling verder gaat."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat niet zien wat de paal laat schommelen, dus hier schommelt hij gewoon uit zichzelf. De standaard achter het wiel, de grond, de maten en het aantal tanden zijn verzonnen. Een echt wiel zou een tweede pal of een beetje wrijving op zijn as nodig hebben, zodat het niet terug kan glippen. Hier blijft het gewoon staan waar de pal het achterlaat.",
  values: { " tooth": " tand", " teeth": " tanden" },
  text: "Onderbroken draaiende beweging van het palrad door de trillende beweging van de arm die een pal draagt."
});
