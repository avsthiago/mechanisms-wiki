M507.tr(319, {
  title: "Compensatie-onrust",
  lede: "De onrust van een goed horloge heeft een rand die in twee helften is doorgesneden. Elke helft is van messing en staal die aan elkaar vast zitten. Als het warm wordt, krullen de helften naar binnen, en het horloge blijft dezelfde tijd houden.",
  alt: "Een onrust, van voren gezien. Een rechte balk loopt omhoog en omlaag door een ronde naaf, met een klein schroefje aan elk uiteinde. Vanaf het bovenuiteinde loopt een gebogen strook om de rechterkant, en vanaf het onderuiteinde loopt een andere om de linkerkant. Elke strook draagt ongeveer halverwege een blokje en eindigt voor de balk.",
  parts: {
    bar: { name: "Balk en naaf", note: "Het midden van de onrust. De schroefjes aan de uiteinden dienen om het horloge af te stellen. De randhelften zitten vast aan de uiteinden." },
    rim: { name: "Randhelften", note: "Elke helft is aan de buitenkant messing en aan de binnenkant staal, aan elkaar vast. Het vrije uiteinde kan naar binnen of naar buiten krullen." },
    weights: { name: "Gewichtjes", note: "Twee kleine gewichtjes op de rand. Kijk hoe ze naar het midden toe bewegen als het warm wordt." },
    spring: { name: "Onrustveer", note: "Een fijne opgerolde veer achter het wiel. Hij trekt het wiel terug naar het midden, dus het blijft zwaaien." }
  },
  controls: { temp: { label: "Temperatuur" } },
  readouts: { plain: "Gewone onrust", this: "Deze onrust" },
  how: [
    "Het wiel zwaait heen en weer op zijn veer. Verander de temperatuur en kijk naar de vrije uiteinden van de rand. Als het warm is, krullen ze naar binnen en brengen ze de gewichtjes dichter bij het midden. Als het koud is, gaan ze naar buiten open.",
    "Warmte maakt een gewoon horloge langzamer. Het wiel wordt iets groter en de veer wordt iets zwakker. Een wiel met zijn gewicht ver naar buiten draait traag, en een wiel met zijn gewicht dicht bij het midden snel. Als je de gewichtjes naar binnen trekt, gaat het wiel dus weer sneller. Het messing aan de buitenkant zet meer uit dan het staal aan de binnenkant, en dat buigt elke helft naar binnen.",
    "De echte beweging is veel te klein om te zien, en het model maakt hem veel groter. Probeer 5 °C, dan 35 °C en vergelijk de gewone onrust met deze."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De veer, het blokje dat hem vasthoudt, de achterplaat en de maten zijn verzonnen. Het wiel zwaait veel langzamer dan een echt. Het krullen is veel groter gemaakt dan echt, zodat je het kunt zien. De uitlezingen gaan ervan uit dat een gewone onrust met een stalen veer 11 seconden per dag verliest voor elke graad warmer, en de echte krul is zo gekozen dat die bij de warme stand precies opheft.",
  values: { " s a day": " s per dag" },
  text: "Compensatie-onrust. t, a, t' is de hoofdbalk van de onrust, met stelschroeven voor de regulering aan de uiteinden. t en t' zijn twee samengestelde balken, waarvan de buitenkant messing is en de binnenkant staal, die gewichten b, b' dragen. Bij toenemende warmte worden deze balken naar binnen gebogen door de grotere uitzetting van het messing, en de gewichten worden zo naar binnen getrokken, waardoor de traagheid van de onrust afneemt. Bij afnemende warmte ontstaat het tegenovergestelde effect. Deze onrust compenseert zowel haar eigen uitzetting en krimp als die van de onrustveer."
});
