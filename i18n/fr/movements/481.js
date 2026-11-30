M507.tr(481, {
  title: "Compteur à gaz humide",
  lede: "Ce compteur mesure la quantité de gaz qui entre dans une maison. Dans un boîtier à moitié plein d’eau, un tambour à quatre chambres courbes tourne pendant que le gaz remplit les chambres l’une après l’autre. Chaque tour laisse passer la même quantité de gaz, donc compter les tours mesure le gaz.",
  alt: "Un boîtier rond vu de face, avec l’avant coupé. Il est rempli d’eau un peu au-dessus du milieu. À l’intérieur, un tambour est partagé en quatre chambres par des parois courbes qui partent du centre en spirale. Un tuyau arrive au centre et se relève, sa bouche juste au-dessus de l’eau.",
  parts: {
    drum: { name: "Tambour", note: "Quatre chambres aux parois courbes. Chaque chambre a une porte près du milieu et une fente sur son bord extérieur. Regarde la marque rouge pour compter les tours." },
    case: { name: "Boîtier", note: "Une boîte fermée, remplie d’eau un peu au-dessus du milieu. Le gaz mesuré sort par le haut." },
    pipe: { name: "Tuyau d’arrivée", note: "Amène le gaz par l’axe creux du tambour, puis se relève, sa bouche au-dessus de l’eau." }
  },
  readouts: { n: "Tours du tambour", v: "Gaz" },
  speed: { label: "Débit de gaz", unit: " tours/min" },
  closed: "Boîtier",
  how: [
    "Le gaz sort du tuyau au milieu, juste au-dessus de l’eau. La porte d’une chambre est ouverte devant lui, et le gaz remplit cette chambre. Le gris plus foncé montre le gaz neuf. La fente extérieure de la chambre est encore sous l’eau, donc le gaz ne peut pas s’échapper.",
    "Le gaz est léger et l’eau est lourde. Le gaz piégé d’un côté du tambour fait monter ce côté, et le tambour tourne. En tournant, la porte de cette chambre plonge sous l’eau et se ferme. Sa fente sort de l’eau et le gaz s’en va, montré plus clair. Ensuite la chambre s’enfonce et se remplit d’eau de nouveau.",
    "Chaque chambre contient une quantité de gaz connue, donc chaque tour du tambour est une quantité connue. Un compteur sur l’axe additionne les tours. Change le débit de gaz : le tambour tourne plus vite, mais chaque tour mesure toujours la même quantité. Choisis Fermé pour voir le compteur comme il est vu de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. L’avant du boîtier et du tambour est coupé. La forme des parois, les fentes, la sortie en haut, les pieds et la quantité de gaz par tour sont inventés. Le compteur est laissé de côté ; les valeurs affichées font son travail. Dans un vrai compteur, l’eau à l’intérieur d’une chambre qui se remplit est un peu plus basse qu’à l’extérieur.",
  values: {},
  text: "Compteur à gaz humide. Le boîtier fixe, A, est rempli d’eau jusqu’au-dessus du centre. Le tambour tournant intérieur est divisé en quatre compartiments, B, B, avec des entrées autour du tuyau central, a, qui amène le gaz par l’un des tourillons creux du tambour. Ce tuyau est relevé pour admettre le gaz au-dessus de l’eau, comme l’indique la flèche près du centre de la figure. Lorsque le gaz entre dans les compartiments, B, B, l’un après l’autre, il fait tourner le tambour dans le sens de la flèche montrée près de sa périphérie, en chassant l’eau qu’ils contiennent. En passant par le haut, les chambres se remplissent d’eau de nouveau. Le volume des compartiments étant connu, et le nombre de révolutions du tambour étant enregistré par un mécanisme à cadran, la quantité de gaz qui passe dans le compteur est enregistrée."
});
