M507.tr(403, {
  title: "Cyclographe à trois règles",
  lede: "Trois règles plates assemblées tracent un arc de cercle sans se servir de son centre. C’est utile quand le centre tomberait très loin du papier. Deux pointes et un crayon suffisent.",
  alt: "Deux longues règles se croisent près du haut et forment un large V renversé, avec une troisième règle fixée en travers, plus bas. Deux petites pointes sont plantées dans le papier, une à l’intérieur de chaque règle inclinée. Un crayon est placé dans l’angle où les règles se croisent et trace un arc pendant que le cadre glisse contre les pointes.",
  parts: {
    rules: { name: "Règles inclinées", note: "Deux règles qui se croisent en haut. Leurs bords intérieurs forment un angle fixe, et le crayon est placé dans cet angle." },
    brace: { name: "Traverse", note: "Une troisième règle fixée en travers des deux autres. Elle empêche l’angle de s’ouvrir ou de se fermer." },
    pins: { name: "Pointes", note: "Deux petites pointes plantées dans le papier aux extrémités de l’arc. Les règles sont poussées contre elles tout le temps." },
    pencil: { name: "Crayon", note: "Tenu dans l’angle des règles. Regarde la ligne qu’il laisse." }
  },
  controls: { h: { label: "Hauteur de l’arc", presets: { "45": "Basse", "75": "Moyenne", "105": "Haute" } } },
  speed: { label: "Vitesse", unit: " balayages par min" },
  readouts: { a: "Angle", r: "Rayon" },
  how: [
    "Marque les deux extrémités de l’arc et son point le plus haut. Pose les règles depuis les extrémités jusqu’au point du haut et fixe-les, avec la traverse. Plante une pointe à chaque extrémité. Fais maintenant glisser le cadre pour que les deux règles touchent toujours leurs pointes. Le crayon, dans l’angle, trace l’arc.",
    "L’angle des règles ne change jamais. Un théorème de géométrie dit que tous les points qui voient les deux pointes sous le même angle se trouvent sur un même cercle. L’angle ne peut donc se déplacer que sur ce cercle, et le crayon en trace une partie.",
    "Essaie un arc bas, puis un arc haut. Un arc plus haut donne un angle plus aigu et un cercle plus petit."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le papier, la taille des règles et les fines lignes de guidage ont été ajoutés. Les règles sont dessinées plus longues que chez Brown pour que les pointes restent dessus pendant presque tout l’arc. Le dernier bout près de chaque pointe n’est pas dessiné. Le crayon est placé un peu à l’intérieur de l’angle pour ne pas gêner les règles. Les pointes touchent les règles à la même petite distance, ce qui garde la ligne tracée parfaitement circulaire.",
  text: "Cyclographe pour décrire des arcs de cercle dans les dessins où le centre est inaccessible. Il est composé de trois règles droites. La corde et la flèche étant tracées, tirer des lignes droites inclinées depuis les extrémités de la première jusqu’au sommet de la seconde, et poser sur ces lignes deux des règles qui se croisent au sommet. Fixer ces règles ensemble, et une autre règle en travers pour servir de traverse, et insérer une pointe ou un point à chaque extrémité de la corde pour guider l’appareil qui, déplacé contre ces points, décrira l’arc au moyen d’un crayon placé dans l’angle des bords croisés des règles inclinées."
});
