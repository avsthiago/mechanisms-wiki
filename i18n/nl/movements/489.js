M507.tr(489, {
  title: "Scheprad met verticale schoepen",
  lede: "Een scheprad waarvan de schoepen altijd recht naar beneden hangen. Ze glijden met de rand voorop het water in en komen er op dezelfde manier uit, zonder erop te slaan.",
  alt: "Scheprad met acht armen. Elke schoep hangt verticaal, vastgehouden door een kruk die met een ring op een vaste excentriek is verbonden.",
  parts: {
    a: { name: "Schoepen", note: "De peddels. Elke schoep kan draaien waar hij aan de armen zit. Eén is rood gemarkeerd, zodat je hem kunt volgen." },
    b: { name: "Armen", note: "Vast aan de as. Ze dragen de peddels rond." },
    c: { name: "Krukken", note: "Een korte hefboom vast aan elke peddel. Draai de kruk en de peddel draait mee." },
    d: { name: "Ring", note: "Een losse ring met eigen armen. Elke arm houdt het uiteinde van een kruk vast." },
    e: { name: "Excentriek", note: "Een ronde schijf die niet draait. Hij zit een beetje opzij van de as, en de ring draait eromheen." }
  },
  controls: { buckets: { label: "Soort schoep", options: { upright: "Rechtopstaande schoepen", fixed: "Vaste schoepen" } } },
  readouts: { ang: "Hoek van het wiel", tilt: "Kanteling van de gemarkeerde schoep", rpm: "Snelheid" },
  viewLabels: { side: "Van voren" },
  how: [
    "De as draait de armen, en de armen dragen de peddels rond in een grote cirkel. De ring gaat even snel rond. Maar het midden van de ring ligt niet op de as. De vaste schijf houdt hem een beetje opzij.",
    "Elke kruk is precies zo lang als die opzijstand. Daardoor wijst de kruk altijd dezelfde kant op terwijl hij ronddraait, zoals een stoeltje in een reuzenrad dat altijd recht blijft hangen. De peddel zit vast aan zijn kruk, dus hij blijft ook rechtop.",
    "Schakel over op vaste schoepen om een gewoon wiel te zien. De peddels slaan bij het ingaan op het water en tillen er bij het uitgaan water uit. Allebei kost onnodig kracht."
  ],
  note: "Dit model is nagebouwd naar Brown's beschrijving. Het aantal armen, de afmetingen en het grijze frame dat de schijf vasthoudt zijn verzonnen.",
  values: {}
});
