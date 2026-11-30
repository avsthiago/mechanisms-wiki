M507.tr(498, {
  title: "Hevelmanometer",
  lede: "Een glazen U-buis met kwik in de bocht meet de druk van stoom. De stoom duwt het kwik aan de ene kant omlaag en aan de andere kant omhoog. Het hoogteverschil vertelt je hoe hard de stoom duwt.",
  alt: "Een hoge glazen U-buis. Zijn linkerbeen is bovenaan verbonden met een pijp met een kraan die van een ketel komt. Zijn rechterbeen is bovenaan open en heeft een schaal ernaast. Kwik vult de bocht en staat in het rechterbeen hoger dan in het linker.",
  parts: {
    tube: { name: "Glazen buis", note: "Een buis die tot een U is gebogen. De linkerkant is verbonden met de stoompijp en de rechterkant is open naar de lucht." },
    mercury: { name: "Kwik", note: "Een vloeibaar metaal, meer dan dertien keer zo zwaar als water. Kijk hoe beide oppervlakken bewegen." },
    pipe: { name: "Pijp en kraan", note: "Brengt stoom van de ketel naar de bovenkant van de linkerkant. De kraan kan hem afsluiten." },
    scale: { name: "Schaal", note: "Toont de druk van de stoom in kilopascal, af te lezen bovenaan het kwik rechts." }
  },
  controls: { p: { label: "Stoomdruk", unit: " kPa", presets: { "0": "Geen", "20": "Laag", "40": "Middel", "60": "Hoog" } } },
  readouts: { p: "Stoom", h: "Niveauverschil" },
  how: [
    "Zonder stoom staat het kwik aan beide kanten van de U even hoog. Dan wordt de stoom bovenaan de linkerkant binnengelaten. Hij duwt het kwik daar omlaag, en het kwik klimt in de rechterkant, waar alleen lucht boven zit.",
    "Het kwik stopt als het extra gewicht van de hogere kant in evenwicht is met de duw van de stoom. Hoe harder de stoom duwt, hoe groter het hoogteverschil. Dit is de nauwkeurigste meter die er is. Maar een ketel met tien keer de druk van de lucht zou een kolom van zo'n 7,6 m hoog nodig hebben, dus hij wordt alleen voor lage drukken gebruikt.",
    "De ene kant zakt terwijl de andere stijgt, dus de streepjes op de schaal liggen half zo ver uit elkaar als de echte hoogte. Probeer Geen, dan Hoog, en kijk hoe de twee oppervlakken evenveel bewegen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown's schaal heeft de streepjes 0 tot 6; hier staat elk streepje voor 10 kilopascal, en het model is op halve grootte getekend. Het bord, de klemmen, de fittingen en de vorm van de kraan zijn verzonnen. Echte stoom zou bovenaan het kwik in water veranderen; hier is hij als een lichte vulling getekend.",
  values: {},
  keep: ["kPa"],
  text: "Hevelmanometer. Het onderste deel van de gebogen buis bevat kwik. Het been van de buis waartegen de schaal is aangebracht, is bovenaan open, het andere been is verbonden met de stoomketel of een ander toestel waarvan de druk moet worden aangegeven. De druk op het kwik in het ene been drukt het daarin omlaag en doet het in het andere omhoog gaan, totdat er evenwicht is ontstaan tussen het gewicht van het kwik en de druk van de stoom in het ene been, en het gewicht van het kwik en de druk van de atmosfeer in het andere. Dit is de nauwkeurigste meter die bekend is; maar omdat een hoge druk zo'n lange buis vereist, is hij vervangen door meters die praktisch nauwkeurig genoeg zijn en een handiger vorm hebben."
});
