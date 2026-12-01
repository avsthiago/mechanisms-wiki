M507.tr(142, {
  title: "De slag van een geleidestaaf veranderen",
  lede: "Een grote schijf draagt een tandwiel rond een klein vast tandwiel, een rondsel. Het tandwiel gaat draaien terwijl het meereist, dus een krukpen erop komt dichter bij het midden en dan weer verder weg. Een stang verbindt de pen met een staaf die op en neer schuift, en de slag van de staaf wordt groter en kleiner. Zijdemachines gebruiken dit om draad gelijkmatig op een spoel te leggen.",
  alt: "Een grote ronde schijf met een klein tandwiel vast in het midden. Een groter tandwiel zit laag op de schijf en grijpt in het kleine. Een platte kruk met een ronde pen is vastgeschroefd op het grote tandwiel. Een stang loopt van de pen recht omlaag naar een staaf die door een blok schuift.",
  parts: {
    disc: { name: "Schijf", note: "De grote schijf, gedraaid door de zwengel op zijn achterkant. Ze draait op een vaste as en draagt het grote tandwiel mee. De donkere streep laat zien hoe ver ze is gedraaid." },
    gear: { name: "Tandwiel", note: "Een tandwiel dat vrij draait op een stift op de schijf. Terwijl de schijf het rondvoert, rollen zijn tanden om het kleine rondsel en draaien het." },
    pinion: { name: "Vast rondsel", note: "Een klein tandwiel, het rondsel, dat nooit draait omdat het aan de as vastzit. Het grote tandwiel moet eromheen rollen." },
    crank: { name: "Kruk en pen", note: "Een korte plaat, vastgeschroefd op het grote tandwiel. Zijn pen gaat mee rond met het wiel. Kijk hoe ver de pen van het midden van de schijf is." },
    rod: { name: "Drijfstang en geleidestaaf", note: "De stang verbindt de krukpen met de geleidestaaf. De staaf kan alleen op en neer door het blok schuiven, dus hij volgt de op en neer gaande beweging van de pen." }
  },
  controls: { size: { label: "Grootte van het tandwiel", options: { "12": "Klein", "16": "Middel", "20": "Groot" } } },
  readouts: { disc: "Schijf", gear: "Tandwiel", stroke: "Slag" },
  how: [
    "Draai de schijf en het grote tandwiel wordt rond het kleine rondsel gevoerd. Het rondsel kan niet draaien, dus de tanden van het grote tandwiel rollen eromheen. Daardoor draait het grote tandwiel ook om zijn eigen stift.",
    "De krukpen zit op het grote tandwiel. Als het draaien de pen dicht bij het midden van de schijf brengt, beweegt de staaf maar een kort stuk op en neer. Als het draaien de pen ver van het midden brengt, beweegt de staaf een lang stuk. De slag verandert een beetje bij elke omwenteling van de schijf.",
    "Probeer het kleine tandwiel, dan het grote. Kijk naar het cijfer van de slag. Een klein tandwiel draait sneller terwijl het rondgaat, dus de slag verandert sneller."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat geen frame zien. De achterplaat, de voet, de as, de zwengel, het geleideblok, de lengtes van stang en staaf, de koppen van stift en bout, de maten en het aantal tanden zijn verzonnen. De stippellijnring op de schijf in de tekening is weggelaten. De keuze van de grootte van het tandwiel is toegevoegd om te laten zien wat die verandert.",
  text: "Beweging gebruikt om de lengte te veranderen van de heen en weer gaande geleidestaaf die in zijdemachines de zijde op spoelen of klossen leidt. Het rechte tandwiel, dat vrij op zijn middelpunt draait, wordt meegevoerd door de grotere ronde schijf, die draait op een vaste middenstift, die aan zijn eind een vast rondsel heeft. Op het rechte tandwiel is een kleine kruk vastgeschroefd, waaraan een drijfstang is gekoppeld die aan de heen en weer gaande geleidestaaf zit. Bij het draaien van de schijf wordt het rechte tandwiel door het vaste rondsel gedwongen gedeeltelijk om zijn middelpunt te draaien, en brengt het daardoor de kruk dichter bij het middelpunt van de schijf. Als de draaiing van de schijf werd voortgezet, zou het rechte tandwiel een hele omwenteling maken. Gedurende een halve omwenteling zou de slag bij elke omwenteling van de schijf met een zeker bedrag zijn ingekort, afhankelijk van de grootte van het rechte tandwiel; en gedurende de andere helft zou hij geleidelijk in dezelfde verhouding zijn verlengd."
});
