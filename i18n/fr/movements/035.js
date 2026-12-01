M507.tr(35, {
  title: "Engrenage elliptique avec pignon coulissant",
  lede: "Un petit engrenage qui tourne à vitesse constante entraîne une grande roue dentée ovale. La roue ovale accélère et ralentit deux fois à chaque tour. Un ressort et une barre à rainure laissent le petit engrenage aller et venir pour suivre l’ovale.",
  alt: "Une grande roue dentée ovale sur une plaque debout. Un petit engrenage rond avec une manivelle s’engrène sur son bord supérieur gauche. Une barre à longue rainure part de l’arbre de la roue ovale et passe le petit engrenage, avec un ressort à boudin dans la rainure.",
  parts: {
    pinion: { name: "Pignon et manivelle", note: "Un petit engrenage s’appelle un pignon. La manivelle le fait tourner à vitesse constante, et son arbre peut glisser le long de la rainure de la barre." },
    gear: { name: "Engrenage elliptique", note: "Une grande roue dentée ovale qui tourne sur un arbre passant par son milieu. Regarde sa bande rouge. Elle se hâte puis traîne, deux fois à chaque tour." },
    bar: { name: "Barre à rainure", note: "Elle pend librement sur l’arbre de la grande roue et peut osciller. Le bloc sombre dans sa rainure tient l’arbre du pignon." },
    spring: { name: "Ressort", note: "Il tire le pignon vers l’arbre de la grande roue. Cela garde les dents ensemble pendant que le bord ovale va et vient." }
  },
  controls: [],
  readouts: { in: "Pignon", out: "Roue ovale" },
  how: [
    "Tourne la manivelle : le petit engrenage, appelé pignon, tourne à vitesse constante. Ses dents poussent la grande roue ovale. Regarde la bande rouge sur la roue ovale. Elle se hâte puis traîne, deux fois à chaque tour. Un signe moins dans l’affichage veut dire l’autre sens.",
    "Le pignon fait passer les dents de la grande roue devant lui à un rythme constant. À un bout long de l’ovale, ces dents sont loin de l’arbre de la grande roue, donc la roue ne tourne que peu. À un côté plat, les dents sont près de l’arbre, donc la même poussée fait tourner la roue plus loin. C’est pourquoi elle accélère et ralentit.",
    "Le bord de l’ovale va et vient en tournant, donc le pignon doit le suivre. Son arbre glisse le long de la rainure de la barre jaune, et le ressort le tire pour garder les dents ensemble. Ralentis bien la vitesse. Regarde le pignon glisser dans la rainure pendant que l’affichage monte et descend."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre pas ce qui fait tourner le pignon, ni ce qui empêche la barre libre de faire un tour complet. Ici une manivelle fait tourner le pignon, et son arbre glisse entre deux rails fixes sur la plaque du fond. La manivelle, les rails, la plaque, les tailles et le nombre de dents ont été inventés.",
  values: {},
  text: "Mouvement de rotation variable produit par un mouvement de rotation uniforme. Le petit pignon droit travaille dans une rainure taillée dans la barre, qui tourne librement sur l’arbre de l’engrenage elliptique. Un ressort est appliqué au palier de l’arbre du pignon, ce qui le maintient engrené ; la rainure de la barre sert à permettre la variation de longueur du rayon de l’engrenage elliptique."
});
