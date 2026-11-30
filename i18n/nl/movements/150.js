M507.tr(150, {
  title: "Expansienokken voor een klep",
  lede: "Vier nokken van verschillende grootte zitten naast elkaar op één draaiende as. Schuif de stapel nokken langs de as en een andere nok zit onder de hefboom. Een grotere nok tilt de hefboom hoger, dus de klepstang beweegt verder.",
  alt: "Een as van het uiteinde gezien, met vier ronde nokken erop, elk iets groter dan die ervoor. Een lange hefboom rust op een nok en wordt aan zijn verre eind op een paal vastgehouden. Een stang hangt aan het midden van de hefboom en schuift in een geleider.",
  parts: {
    shaft: { name: "Aandrijfas", note: "Ze draait de hele tijd. Het donkere merkteken op haar eind laat de draaiing zien." },
    cams: { name: "Vier nokken", note: "Elk is een ronde plaat met één bult. De bulten zijn verschillend groot. De hele stapel schuift langs de as." },
    key: { name: "Schuivende spie", note: "Een lange strook langs de as. Hij laat de nokken met de as meedraaien, maar laat ze toch schuiven. Kijk hoe hij draait." },
    lever: { name: "Hefboom", note: "Vastgehouden door een pen aan zijn rechtereind. Zijn linkereind rust op de nok die op één lijn met hem zit." },
    rod: { name: "Klepstang", note: "Hangt aan het midden van de hefboom en schuift op en neer in een geleider. Hij bedient de klep." }
  },
  controls: { cam: { label: "Nok in gebruik", options: { "0": "De kleinste", "1": "Klein", "2": "Groot", "3": "De grootste" } } },
  readouts: { lift: "Stijging van de hefboom", rod: "Slag van de stang" },
  how: [
    "De as draait. Elke nok draait mee en elke heeft één bult. Als een bult bovenaan komt, duwt hij het linkereind van de hefboom omhoog. Als de bult voorbij is, valt de hefboom terug.",
    "De klepstang hangt aan het midden van de hefboom, dus hij beweegt met de hefboom op en neer, maar ongeveer half zo ver. Alleen de nok die op één lijn met de hefboom zit, telt. De andere draaien ernaast voorbij zonder hem te raken.",
    "Probeer De kleinste, dan De grootste. Kijk hoe de stapel nokken schuift en kijk dan naar de hefboom en de stang. Een grotere bult geeft een langere slag."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het aantal nokken, hun maten en de vorm van elke bult zijn verzonnen. De paal voor de pen van de hefboom, de geleider voor de stang, de lagerwand achter de as en de voet zijn toegevoegd om alles overeind te houden. Brown tekent de hefboom van opzij. Hier is het eind van de hefboom een kleine puntige voet, en de hoogte van de hefboom is precies uitgerekend uit de rand van de nok eronder. Als een grote bult naast de voet stijgt, tilt hij de hefboom aan zijn staaf op. De lange spie langs de as is getekend om te laten zien hoe de nokken schuiven en toch met de as meedraaien.",
  text: "Een kleppenbeweging voor het expansief werken met stoom. De reeks nokken met verschillende slag is in de lengte van de as verschuifbaar, zodat elk ervan kan worden laten werken op de hefboom waaraan de klepstang is gekoppeld. Een grotere of kleinere beweging van de klep wordt verkregen, naarmate een nok met grotere of kleinere slag tegenover de hefboom staat."
});
