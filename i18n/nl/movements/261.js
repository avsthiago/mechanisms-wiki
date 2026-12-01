M507.tr(261, {
  title: "Gewicht met een korte neerwaartse slag",
  lede: "Een draaiende schijf laat een gewicht aan een koord op en neer gaan. Het koord is ook op een trommel op de schijf gewonden. Dus elke stijging is langer dan elke daling en het gewicht klimt bij elke omwenteling een beetje.",
  alt: "Een schijf draait op een beugel aan een muur. Een schakel verbindt een pen op de schijf met een arm die zwaait om een draaipunt hoog op de muur. Een katrol aan het uiteinde van de arm draagt een koord. Het ene uiteinde van het koord hangt omlaag naar een gewicht, het andere loopt omlaag naar een trommel op de schijf.",
  parts: {
    disc: { name: "Schijf", note: "Draait op een beugel die aan de muur zit. Een krukpen erop drijft de schakel aan." },
    link: { name: "Schakel", note: "Verbindt de krukpen met de zwaaiende arm, zodat de arm bij elke omwenteling een keer op en neer wiegt." },
    arm: { name: "Zwaaiende arm en katrol", note: "Draait hoog op de muur en draagt de katrol aan zijn verre uiteinde. Het koord loopt over de katrol." },
    drum: { name: "Trommel", note: "Een kleine trommel op de voorkant van de schijf. Hij windt het koord in terwijl hij draait. Kijk naar de rode streep op zijn rand." },
    cord: { name: "Koord", note: "Vastgebonden aan de trommel, over de katrol en omlaag naar het gewicht." },
    w: { name: "Gewicht", note: "Hangt aan het koord. Kijk hoe ver het stijgt en hoe ver het daalt." }
  },
  controls: { end: { label: "Uiteinde van het koord", options: { drum: "Op de draaiende trommel", still: "Stilgehouden" } } },
  readouts: { u: "Laatste stijging", d: "Laatste daling" },
  how: [
    "Draai de schijf en de schakel wiegt de arm op en neer. De katrol op de arm tilt het koord op en laat het weer zakken. Het gewicht gaat op en neer, veel verder dan de katrol beweegt.",
    "Als de katrol stijgt, neemt hij aan beide kanten tegelijk koord op. Dus het gewicht stijgt twee keer zo ver als de katrol. Tegelijk windt de trommel bij elke omwenteling een beetje koord in. Dat komt bij elke stijging erbij en gaat van elke daling af, dus het gewicht kruipt omhoog.",
    "Probeer Stilgehouden en de trommel stopt, alsof het koord aan een spijker is vastgebonden. Nu zijn stijging en daling gelijk. Ga dan terug naar Op de draaiende trommel en vergelijk de aflezingen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De maten, de muur en de beugels zijn verzonnen. Stilgehouden stopt de trommel, wat hetzelfde is als Brown's idee om het koord aan een vast punt te binden. Als het koord op de trommel wordt gewonden, zou het gewicht al snel de katrol bereiken, dus draait het model de schijf terug als het dichtbij komt. Dan zijn de dalingen langer dan de stijgingen tot het gewicht weer laag is.",
  values: {},
  text: "Een samengestelde beweging, waarbij het gewicht W verticaal heen en weer beweegt; de neerwaartse slag is korter dan de opwaartse slag. B is een draaiende schijf met een trommel waaromheen het koord D wordt gewonden. Een arm C is scharnierend verbonden met de schijf en met de bovenste arm A, zodat wanneer de schijf draait de arm A op en neer beweegt, trillend om het punt G. Deze arm draagt de katrol E mee. Stel dat we het koord van de trommel losmaken en aan een vast punt binden, en dan de arm A op en neer bewegen: het gewicht W zal dezelfde afstand afleggen, en daarbovenop de beweging die het koord eraan geeft, dat wil zeggen, de beweging zal verdubbeld zijn. Laten we nu het koord aan de trommel bevestigen en de schijf B laten draaien, dan zal het gewicht verticaal bewegen met de heen-en-weergaande beweging waarbij de neerwaartse slag korter is dan de opwaartse slag, omdat de trommel voortdurend het koord inneemt."
});
