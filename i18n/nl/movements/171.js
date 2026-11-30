M507.tr(171, {
  title: "Omkeermechanisme van een oscillerende machine",
  lede: "Twee stangen, elk aangedreven door een eigen excentriek, laten een gebogen schakel schommelen. Een blok in de schakel bedient een geleider, en de geleider beweegt de klep van de machine. Het blok naar het ene uiteinde van de schakel brengen laat de machine de ene kant op draaien, en naar het andere uiteinde laat hem achteruit draaien.",
  alt: "Bovenaan draagt een as twee ronde schijven in twee ringen. Een stang hangt van elke ring naar de uiteinden van een gebogen schakel met gleuf. Links steekt een handvat uit de schakel. Een rechte stang hangt van een blok in de gleuf omlaag naar een gebogen boog met een gleuf, rond een rond lager, de tap. Twee opstaande palen geleiden de boog, en een arm komt van links naar een pen in zijn gleuf.",
  parts: {
    disc: { name: "Excentriekschijven", note: "Twee ronde schijven die op de as vastzitten, elk uit het midden. Ze draaien in de ringen en duwen de stangen op en neer." },
    rod: { name: "Excentriekstangen", note: "Elke stang heeft bovenaan een ring die om een schijf past. Het andere uiteinde zit met een pen aan een uiteinde van de schakel." },
    link: { name: "Schakel met gleuf", note: "Een gebogen staaf met een gleuf erin. De twee stangen laten hem schommelen. Het handvat links verschuift hem zijwaarts." },
    block: { name: "Blok en stang", note: "Een blok rijdt in de gleuf van de schakel en draagt een rechte stang. Kijk ernaar. Het volgt de stang waar het het dichtst bij is." },
    slide: { name: "Gebogen geleider", note: "Een boog rond de tap, met een gebogen gleuf erin. Hij beweegt op en neer tussen twee palen als de stang hem duwt." },
    arm: { name: "Klepsarm", note: "Een arm op de schommelas met een pen in de gleuf van de geleider. De pen beweegt met de geleider op en neer, en dit bedient de klep." }
  },
  controls: { b: { label: "Blok in de gleuf", options: { "-1": "Linkeruiteinde", 0: "Midden", 1: "Rechteruiteinde" } } },
  readouts: { v: "Klep", s: "Slag", d: "Machine" },
  how: [
    "De as laat twee ronde schijven draaien die uit het midden vastzitten, excentrieken genoemd. Elke schijf duwt zijn eigen stang op en neer. De twee stangen houden de uiteinden van een gebogen schakel vast, dus de schakel schommelt. Kijk naar het rode blok.",
    "Het blok zit in de gleuf van de schakel en rijdt op een rechte stang. Met het blok aan het ene uiteinde van de gleuf kopieert het de stang aan dat uiteinde. Aan het andere uiteinde kopieert het de andere stang, en de klep werkt andersom. In het midden heffen de twee stangen elkaar op en beweegt de klep bijna niet. De stang duwt een gebogen geleider, en een pen in de gleuf van de geleider draagt de beweging over naar de klep. De gleuf is gebogen rond de tap, dus de machine kan zwaaien zonder de pen te bewegen.",
    "Probeer linkeruiteinde, dan midden, dan rechteruiteinde. Kijk naar het rode blok en de waarde van de machine."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het frame, de palen, de pilaar voor de schommelas, de afmetingen van de schijven en het handvat aan de schakel zijn verzonnen. Brown's hefboom loopt buiten de tekening, dus hier is het een kort handvat dat aan de schakel vastzit. Het zwaaien van de cilinder op zijn tap is niet getoond. De arm die de klep bedient is recht getekend.",
  values: { "Still": "Stil", "Forward": "Vooruit", "Reverse": "Achteruit" },
  text: "Klepbeweging en omkeermechanisme zoals gebruikt in oscillerende scheepsmachines. De twee excentriekstangen geven een slingerende beweging aan de gleufschakel, die de gebogen geleider over de tap bedient. In de gleuf van de gebogen geleider zit een pen die vastzit aan de arm van een schommelas, die beweging geeft aan de klep. De kromming van de gleuf in de geleider is een cirkelboog beschreven vanuit het middelpunt van de tap, en omdat hij met de cilinder meebeweegt, hindert hij de slag van de klep niet. De twee excentrieken en de schakel zijn zoals die van de schakelbeweging die in locomotieven wordt gebruikt."
});
