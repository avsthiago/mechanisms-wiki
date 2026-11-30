M507.tr(56, {
  title: "Levier qui embraye et débraye un engrenage de tour",
  lede: "Un tour peut faire tourner sa pièce vite ou lentement. Un levier fait glisser un grand engrenage contre un petit pour une rotation lente et forte. Baisse le levier et le grand engrenage glisse en arrière, hors du chemin.",
  alt: "Le bout de la poupée d’un tour. Une poulie étagée à droite porte un petit engrenage. Un grand engrenage à gauche s’engrène avec lui. Devant, un levier debout avec une rainure courbe tient l’arbre du grand engrenage.",
  parts: {
    drive: { name: "Petit engrenage", note: "Il est fixé à l’arbre de la poulie étagée, donc il tourne tout le temps. Sa bande rouge montre qu’il tourne." },
    pulley: { name: "Poulie étagée", note: "Une poulie à gradins entraînée par une courroie, omise ici. Déplacer la courroie sur un autre gradin change la vitesse." },
    driven: { name: "Grand engrenage", note: "Il tourne sur un court arbre tenu dans un bloc coulissant. Regarde la bande rouge : il n’est entraîné que tant que ses dents touchent le petit engrenage." },
    lever: { name: "Levier", note: "Il pivote sur une cheville du bâti. La rainure courbe de son bout bas tient l’arbre du grand engrenage." }
  },
  controls: { lever: { label: "Levier", options: { up: "Levé, engrené", down: "Baissé, dégagé" } } },
  readouts: { pul: "Poulie", big: "Grand engrenage" },
  how: [
    "La courroie garde la poulie et le petit engrenage en rotation. Quand le levier est levé, le grand engrenage est pressé contre le petit. Leurs dents s’emboîtent, donc le grand engrenage tourne aussi, lentement et dans l’autre sens.",
    "Le levier pivote sur une cheville. L’arbre du grand engrenage passe dans une rainure courbe du levier et dans une rainure droite du bâti. La rainure courbe n’est pas centrée sur la cheville. Un bout est plus loin de la cheville que l’autre. Quand le levier descend, la rainure glisse sur l’arbre et le tire plus près de la cheville. La rainure droite ne lui permet de bouger qu’en arrière, donc le grand engrenage quitte le petit.",
    "Essaie Baissé, dégagé. Regarde l’arbre glisser en arrière et le grand engrenage ralentir jusqu’à l’arrêt. Puis lève le levier et vois les dents se retrouver."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La forme exacte du bâti et du levier, le bloc coulissant, le nombre de dents et les tailles ont été inventés. Le palier éloigné de l’arbre de la poulie et la courroie sont omis. De vrais engrenages pourraient avoir besoin d’une petite poussée pour glisser dent dans creux ; le modèle les aligne pendant qu’ils se rapprochent.",
  values: {},
  text: "Employé pour embrayer et débrayer la commande de vitesse des tours. En abaissant le levier, l’arbre de la grande roue est tiré en arrière, parce que la rainure dans laquelle il glisse est taillée de façon excentrique par rapport au centre ou point d’appui du levier,"
});
