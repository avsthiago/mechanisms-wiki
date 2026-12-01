M507.tr(358, {
  title: "Chariot mené par fusée",
  lede: "Une manivelle fait tourner un cône à rainure en spirale, appelé fusée. Une bande enroulée dans la rainure tire un chariot le long d’une voie. Là où le cône est large, le chariot va vite, et là où il est fin, le chariot rampe, même si la manivelle tourne régulièrement.",
  alt: "Une manivelle fait tourner un arbre horizontal tenu dans deux paliers, avec un cône à son bout. Une bande enroulée dans la rainure en spirale du cône revient vers un bras sur un petit chariot à quatre roues posé sur deux rails. Au bout des rails, un tambour sur un axe vertical tient une corde attachée à l’arrière du chariot.",
  parts: {
    crank: { name: "Manivelle et arbre", note: "Tournée à la main à vitesse régulière. Le cône est fixé au bout de son arbre." },
    fusee: { name: "Fusée", note: "Un cône avec une seule rainure en spirale taillée tout autour, large au bout de la manivelle et fin à la pointe." },
    band: { name: "Bande", note: "Attachée au bout large de la fusée et enroulée le long de sa rainure. Son autre bout est attaché au bras du chariot." },
    carriage: { name: "Chariot", note: "Roule sur deux rails. La bande le tire vers la fusée. Regarde comment sa vitesse change." },
    drum: { name: "Tambour à ressort", note: "Un tambour avec un ressort à l’intérieur. Sa corde tire le chariot en arrière chaque fois que la bande est lâchée." }
  },
  controls: { body: { label: "La bande s’enroule sur", options: { fusee: "Fusée", drum: "Tambour lisse" } } },
  readouts: { v: "Chariot", r: "Rayon de la bande" },
  how: [
    "La manivelle tourne à vitesse constante. Chaque tour enroule une boucle de bande sur la fusée et rapproche le chariot. La bande monte dans la rainure en s’enroulant, du bout large vers la pointe fine.",
    "Un tour tire autant de bande que la distance autour de la rainure à cet endroit. Autour du bout large, c’est long, donc le chariot va vite. Autour de la pointe fine, c’est court, donc le chariot va lentement. La vitesse du chariot suit la taille du cône là où se trouve la bande. Quand la bande est de nouveau lâchée, le tambour à ressort ramène le chariot en arrière.",
    "Regarde les deux mesures monter et descendre ensemble. Essaie ensuite Tambour lisse. Maintenant la bande s’enroule toujours sur la même taille, donc le chariot avance à presque une seule vitesse régulière."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre pas ce qui ramène le chariot, donc le tambour à ressort et sa corde ont été ajoutés. Les rails, le bras du chariot, les dimensions et le nombre de tours de la rainure ont été inventés. Le chariot de Brown a une roue sur chaque essieu ; celui-ci en a deux, pour pouvoir tenir sur deux rails. Le tambour lisse est un ajout pour comparer.",
  text: "Translation de chariot, rendue variable par une fusée selon la variation du diamètre à l’endroit où agit la bande."
});
