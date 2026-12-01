M507.tr(110, {
  title: "Double vis pour bobinage",
  lede: "Un rouleau tourne régulièrement et un guide-fil glisse le long de lui, d’abord dans un sens puis en retour. Le rouleau a deux filets de vis fins, enroulés chacun dans un sens. Deux demi-écrous se relaient pour les saisir, donc le guide peut poser le fil régulièrement sur une bobine.",
  alt: "Un rouleau horizontal entre deux plaques verticales. La moitié gauche a un filet de vis fin et la moitié droite en a un autre, avec un tronçon lisse entre les deux. Sous le rouleau, une broche basculante porte deux bras avec des demi-écrous, l’un au-dessus du filet de gauche et l’autre sous le filet de droite. Un levier se dresse au bout de droite.",
  parts: {
    roller: { name: "Rouleau", note: "Une tige avec un filet de vis fin sur chaque moitié. La moitié gauche est enroulée dans un sens et la moitié droite dans l’autre. La bande rouge montre quand il tourne." },
    nuts: { name: "Demi-écrous", note: "Deux blocs qui saisissent un filet. L’un se trouve au-dessus du filet de gauche. L’autre se trouve sous le filet de droite. Un seul saisit à la fois." },
    spindle: { name: "Broche basculante", note: "Une tige à côté du rouleau avec deux bras et un levier. Basculer le levier soulève un demi-écrou et abaisse l’autre. Toute la broche glisse quand la prise la tire." },
    guide: { name: "Guide-fil", note: "Un anneau sur un montant qui avance avec la broche. Un fil y passerait. Regarde-le glisser vers un bout, attendre, puis revenir." }
  },
  controls: { stroke: { label: "Longueur du balayage", presets: { "20": "Court", "50": "Moyen", "80": "Complet" } } },
  readouts: { turns: "Rouleau", pos: "Guide" },
  values: { " turns": " tours" },
  how: [
    "Le rouleau tourne toujours dans le même sens. Chaque filet fonctionne comme un boulon tenu immobile : si un écrou le saisit, l’écrou est poussé le long du rouleau. Un filet enroulé dans un sens pousse l’écrou vers la gauche. Un filet enroulé dans l’autre sens le pousse vers la droite.",
    "La broche tient un demi-écrou pour chaque filet. Basculer le levier abaisse un demi-écrou sur son filet et soulève l’autre. Quand le guide arrive au bout de son balayage, le levier bascule. Regarde les deux demi-écrous échanger leur place, avec une courte pause pendant laquelle aucun ne saisit.",
    "Un filet fin ne déplace le guide que de très peu à chaque tour, donc le fil est posé régulièrement. Essaie un balayage court, puis le balayage complet, et regarde combien de tours du rouleau chacun demande."
  ],
  text: "Mouvement circulaire uniforme transformé en mouvement rectiligne uniforme ; employé dans les bancs à broches pour conduire ou guider le fil sur les bobines. Le rouleau est divisé en deux parties, portant chacune un filet de vis fin, l’un à droite et l’autre à gauche. La broche parallèle au rouleau a des bras qui portent deux demi-écrous, ajustés aux vis, l’un au-dessus et l’autre sous le rouleau. Quand un demi-écrou est engagé, l’autre est dégagé. En pressant le levier vers la droite ou vers la gauche, on fait avancer la tige dans l’un ou l’autre sens."
});
