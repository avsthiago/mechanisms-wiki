M507.tr(366, {
  title: "Perceuse",
  lede: "Une manivelle fait tourner un grand engrenage conique, qui fait tourner un petit engrenage, appelé pignon, sur un arbre de perçage vertical : le foret tourne donc vite. L’arbre de perçage peut glisser à travers le petit engrenage, et une pédale le pousse vers le bas dans la pièce pendant qu’il tourne.",
  alt: "Un bâti porte un grand engrenage conique sur un arbre horizontal avec une manivelle, qui s’engrène avec un petit engrenage conique sur un arbre de perçage vertical. Le foret pend sous le bâti. Une longue pédale au bas est reliée par une tige et un levier coudé au haut de l’arbre de perçage.",
  parts: {
    big: { name: "Manivelle et engrenage moteur", note: "Tu tournes la manivelle. L’engrenage moteur du même arbre a deux fois plus de dents que le petit." },
    small: { name: "Pignon", note: "Il tourne deux fois à chaque tour de l’engrenage moteur. Il fait tourner l’arbre de perçage, mais le laisse glisser de haut en bas." },
    drill: { name: "Arbre de perçage", note: "Il tourne avec le petit engrenage et glisse vers le bas à travers lui. Une rainure le long de l’arbre retient une clavette de l’engrenage. Regarde-le descendre." },
    levers: { name: "Pédale et leviers", note: "Quand on appuie sur le bout de la pédale, la tige monte, et le levier coudé du haut pousse le foret vers le bas." }
  },
  controls: { p: { label: "Pédale enfoncée", presets: { "0": "En haut", "50": "À moitié", "100": "En bas" } } },
  speed: { label: "Vitesse de la manivelle" },
  readouts: { c: "Manivelle", d: "Foret", p: "Foret descendu" },
  how: [
    "Tourne la manivelle. L’engrenage moteur tourne avec elle, et ses dents poussent les dents du petit engrenage. Le petit engrenage a moitié moins de dents, donc il tourne deux fois plus vite. Il est monté sur l’arbre de perçage vertical, donc le foret tourne deux fois plus vite que la manivelle.",
    "L’arbre de perçage traverse le petit engrenage. Une rainure le long de l’arbre fait tourner l’engrenage et l’arbre ensemble, mais l’arbre peut glisser librement. Appuie sur la pédale et les leviers poussent l’arbre vers le bas, pendant que les engrenages continuent de le faire tourner.",
    "Essaie d’appuyer sur la pédale à moitié, puis jusqu’en bas, et regarde le foret descendre pendant qu’il tourne."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le bâti, le sol et le support de la pédale ont été ajoutés pour que l’ensemble tienne debout. Le nombre de dents, les dimensions et la profondeur que le foret peut atteindre ont été inventés. La rainure et la clavette à l’intérieur du petit engrenage sont cachées : seule une bande sur l’arbre montre la rainure.",
  values: {},
  text: "Perceuse. Par le grand engrenage conique, le mouvement de rotation est donné à l’arbre de perçage vertical, qui glisse à travers le petit engrenage conique mais est obligé de tourner avec lui par une clavette et une rainure, et est abaissé par une pédale reliée au levier du haut."
});
