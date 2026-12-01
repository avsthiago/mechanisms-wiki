M507.tr(270, {
  title: "Palier antifriction de poulie",
  lede: "Une corde fait tourner une poulie, et la poulie doit tourner sur son arbre. Le métal qui frotte sur le métal gaspille de l’effort et s’use. Ici, la poulie repose sur une couronne de petits galets, donc les surfaces roulent l’une sur l’autre et ne frottent pas.",
  alt: "Deux poulies identiques côte à côte, avec une corde qui passe sur chacune. À gauche, la poulie est vue de l’extérieur, avec une plaque ronde et des boulons autour du milieu. À droite, elle est ouverte en coupe : six petits galets forment une couronne autour de l’arbre.",
  parts: {
    pulley: { name: "Poulie", note: "La grande roue sur laquelle passe la corde. À droite, son moyeu est ouvert en coupe pour que tu voies l’intérieur. La corde la fait tourner." },
    rollers: { name: "Galets", note: "Six petits cylindres entre l’arbre et la poulie. Chacun tourne sur son propre axe et fait aussi le tour de l’arbre. Regarde la bande rouge sur un galet." },
    shaft: { name: "Arbre", note: "L’épaisse tige au milieu qui porte la poulie. Elle est fixée à la plaque du fond." },
    rope: { name: "Corde", note: "Elle passe sur le haut de chaque poulie et pend des deux côtés. Les marques rouges montrent sa vitesse." }
  },
  controls: { shaft: { label: "Arbre", options: { "0": "Fixe et immobile", "0.5": "Tourne dans le même sens", "-0.5": "Tourne dans l’autre sens" } } },
  readouts: { p: "Poulie", o: "Galets, tour de l’arbre", s: "Galets, rotation propre" },
  how: [
    "À gauche, tu vois la poulie de l’extérieur : une plaque ronde avec des boulons, et le bout de l’arbre au milieu. À droite, la même poulie est ouverte en coupe. Entre l’arbre et la roue, il y a six petits galets.",
    "La corde fait tourner la roue. Le trou de la roue roule sur les galets, et les galets roulent sur l’arbre. Rien ne glisse. Un galet fait le tour de l’arbre plus lentement que la roue ne tourne, et tourne sur son propre axe plus vite que la roue.",
    "Essaie les trois réglages de l’arbre. Quand il est fixe, les galets tournent autour de lui. Si l’arbre tourne aussi, les galets tournent plus vite ou plus lentement, mais ils ne glissent jamais."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre une poulie de l’extérieur et la même poulie ouverte en coupe, avec une corde sur chacune. La plaque du fond et le socle, les bouts de l’arbre, les boulons, le nombre et la taille des galets et les vitesses ont été inventés. Ici, les galets n’ont pas de cage pour les tenir écartés. Brown dessine les bouts de la corde pendants ; ici ils continuent hors de vue.",
  values: {},
  text: "Palier antifriction pour une poulie."
});
