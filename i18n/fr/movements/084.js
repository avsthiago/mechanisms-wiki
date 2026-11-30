M507.tr(84, {
  title: "Came et cadre à double crémaillère",
  lede: "Une came qui tourne peut pousser un cadre vers la gauche, le pousser vers la droite, ou le laisser tranquille. Ce qui se passe dépend seulement de la hauteur à laquelle le cadre est suspendu. Une machine à vapeur utilisait cela pour ouvrir ou fermer sa soupape de vapeur peu à peu.",
  alt: "Un long cadre aux bouts arrondis a des dents de scie le long de ses bords intérieurs du haut et du bas. Il est suspendu à une tige par une boucle dont les chevilles se trouvent dans une fente du cadre. Une roue à quatre bras tourne au milieu du cadre, et une cheville sur chaque bras peut atteindre une rangée de dents. Des tiges aux bouts du cadre glissent dans des fentes de deux montants.",
  parts: {
    cam: { name: "Came", note: "Une roue avec une courte cheville sur chacun de ses quatre bras. Elle tourne tout le temps. Regarde la cheville rouge pour compter les tours." },
    frame: { name: "Cadre à crémaillère", note: "Un cadre avec une rangée de dents de scie sur son bord supérieur et une autre sur son bord inférieur. Ses tiges d’extrémité glissent dans les fentes des deux montants." },
    rod: { name: "Tige de suspension", note: "Elle tient le cadre par une boucle à deux chevilles. Les chevilles sont dans une longue fente, donc le cadre peut glisser de côté mais doit monter et descendre avec la tige." }
  },
  controls: { rod: { label: "Tige", options: { up: "Levée", mid: "Au milieu", down: "Baissée" } } },
  readouts: { turns: "Came", pos: "Cadre" },
  how: [
    "La came tourne dans l’intervalle entre les deux rangées de dents. Quand le cadre est suspendu au milieu, les chevilles manquent les deux rangées. La came tourne et le cadre reste immobile.",
    "Lève la tige et la rangée de dents du bas monte dans la trajectoire des chevilles. Les chevilles passent le point le plus bas du cercle en allant vers la droite, donc chacune pousse le cadre d’une dent vers la droite. Baisse la tige et c’est la rangée du haut qui rencontre les chevilles. Au point le plus haut du cercle, elles vont vers la gauche, donc le cadre va vers la gauche. Quand une rangée n’a plus de dents, les chevilles la manquent et le cadre s’arrête au bout de sa fente.",
    "Le modèle s’ouvre avec la tige levée. Compte : quatre chevilles font avancer le cadre de quatre dents à chaque tour de la came. Puis essaie Au milieu, puis Baissée. Dans une machine, un régulateur de vitesse levait ou baissait la tige, et le cadre ouvrait ou fermait la soupape de vapeur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre la came comme une roue à rayons, donc ici chaque bras porte une cheville qui atteint les dents. Les montants, la base, la poutre du haut qui guide la tige, le support de l’arbre, toutes les tailles et le nombre de dents ont été inventés. Les rangées de dents sont courtes pour qu’elles s’épuisent juste quand le cadre arrive au bout de sa fente.",
  values: { " turns": " tours", " teeth": " dents" },
  text: "Le cadre à double crémaillère, B, est suspendu à la tige, A. Un mouvement rotatif continu est donné à la came, D. Quand l’arbre de la came est à mi-chemin entre les deux crémaillères, la came n’agit sur aucune d’elles ; mais en levant ou en baissant la tige, A, on amène soit la crémaillère inférieure, soit la supérieure à portée de la came, et le cadre se déplace vers la gauche ou vers la droite. Ce mouvement a été employé avec le régulateur d’une machine, la tige, A, étant reliée au régulateur, et le cadre à la soupape d’admission ou de réglage."
});
