M507.tr(243, {
  title: "Eén riem naar twee staande assen",
  lede: "Eén riem neemt de draaiing van een liggende as over en geeft die tegelijk door aan twee staande assen. Onderweg maakt de riem een kwartslag. Zo kan een machine assen aandrijven die in verschillende richtingen wijzen, vanuit één bron.",
  alt: "Een platte achterplaat draagt in het midden een grote katrol met aan elke kant een kleinere katrol. Een riem loopt om alle drie, dan naar twee hoge staande assen, een aan elk uiteinde, en recht tussen die twee heen.",
  parts: {
    drive: { name: "Middelste katrol", note: "Zit op de liggende as. Hij drijft aan. De riem loopt eronderdoor." },
    guide: { name: "Geleidekatrollen", note: "Twee kleine katrollen die de riem draaien zodat hij de staande katrollen kan bereiken. Ze draaien de andere kant op dan de middelste katrol." },
    upright: { name: "Staande katrollen", note: "Een op elke hoge as. De riem gaat er voor de helft omheen. Kijk hoe de streep bovenop draait." },
    belt: { name: "Riem", note: "Eén eindeloze platte riem. Hij loopt vlak om de staande katrollen en op zijn kant om de andere. Kijk hoe het rode merkteken rondgaat." }
  },
  controls: { mid: { label: "Middelste katrol", options: { small: "Klein", big: "Groot" } } },
  readouts: { mid: "Midden", up: "Staande assen", bd: "Riemsnelheid" },
  how: [
    "Draai de middelste katrol en de riem beweegt mee. Hij gaat om de twee kleine katrollen, naar de hoge katrol links, recht over naar de hoge katrol rechts, en terug. Beide hoge assen draaien dezelfde kant op.",
    "De riem beweegt overal even snel. Een grote katrol draait langzaam, terwijl een kleine katrol snel draait om bij te blijven. De hoge katrollen zijn groter dan de middelste, dus draaien ze langzamer. Waar de riem van een liggende naar een staande katrol gaat, maakt hij een kwartslag.",
    "Probeer de kleine middelste katrol en dan de grote. De riem gaat langzamer rond de kleine, dus draaien de hoge assen ook langzamer."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De achterplaat, de lagers, de assen, de maten en het rode merkteken zijn verzonnen. Brown tekent de twee stukken riem bovenaan bijna op elkaar. Hier loopt het ene stuk ervoor en het andere erachter, zodat ze elkaar niet raken.",
  values: { " rpm": " tpm", " cm/s": " cm/s" },
  text: "Stelt een manier voor om kracht over te brengen van een horizontale as naar twee verticale met behulp van katrollen en een band."
});
