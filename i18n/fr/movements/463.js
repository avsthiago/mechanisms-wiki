M507.tr(463, {
  title: "Barrage automatique",
  lede: "Un barrage en travers d’un cours d’eau, fait de deux planches articulées qui s’ouvrent toutes seules en cas de crue. Quand l’eau monte trop, elles basculent et laissent l’eau jaillir par le fond, ce qui emporte la vase. Quand l’eau redescend, elles se referment.",
  alt: "Vue de côté en coupe d’un cours d’eau qui coule de gauche à droite. Une haute planche est dressée en travers sur une cheville, avec une petite encoche en haut, et une planche plus courte, en dessous et en amont d’elle, sur sa propre cheville, leurs bords se chevauchant. L’eau est profonde à gauche et peu profonde à droite.",
  parts: {
    upper: { name: "Planche du haut", note: "La grande planche. Sa cheville est sous son milieu, donc l’eau en haut la fait tourner avec le haut vers l’aval. Regarde la cheville rouge." },
    lower: { name: "Planche du bas", note: "La planche courte du fond. Son bord supérieur appuie sur la planche du haut et aide à la tenir fermée. Quand la planche du haut bascule, elle pousse celle-ci dans l’autre sens." },
    mud: { name: "Vase", note: "De la vase que le cours d’eau laisse au fond tant que le barrage est fermé. L’eau qui jaillit le long du fond l’emporte." }
  },
  controls: { q: { label: "Eau dans la rivière", presets: { "100": "Ordinaire", "450": "Crue" } } },
  speed: { label: "Vitesse du temps" },
  readouts: { h: "Eau", g: "Inclinaison", m: "Vase" },
  how: [
    "Dans un cours d’eau ordinaire, les deux planches se tiennent droites et retiennent l’eau. L’eau s’écoule par l’encoche en haut de la planche du haut. La vase se dépose lentement au fond, devant le barrage.",
    "Chaque planche tourne sur une cheville un peu sous son milieu. L’eau presse plus fort quand elle est plus profonde, donc l’essentiel de la poussée est en bas, et la planche du haut reste fermée. Quand l’eau passe par-dessus son sommet, il y a plus de poussée au-dessus de la cheville qu’en dessous. La planche du haut bascule et repousse l’autre dans le sens opposé. Une ouverture se crée le long du fond, et l’eau jaillit et emporte la vase. Quand l’eau baisse, la poussée du bas l’emporte et les deux se referment.",
    "Mets l’eau sur Crue et regarde le niveau monter jusqu’à ce que les planches basculent. Reviens ensuite à Ordinaire et regarde-les se fermer."
  ],
  note: "Ce modèle est reconstruit d’après la description de Brown et ses deux dessins, qui montrent le barrage fermé et ouvert. Les chevilles, le mur qui les tient, les butées, la profondeur de l’eau en aval du barrage et la vase sont inventés. Les planches sont supposées flotter juste assez pour que leur propre poids ne compte pas. Chaque rotation est calculée d’après la pression de l’eau sur les deux faces des deux planches. La vitesse à laquelle le bassin se remplit est choisie pour que tu puisses voir le changement.",
  values: { " m": " m", " cm": " cm" },
  text: "Barrage et vanne de chasse à fonctionnement automatique. Deux vantaux tournent sur des pivots placés sous leurs centres ; le vantail supérieur est beaucoup plus grand que l’inférieur, et tourne dans le sens du courant, tandis que l’inférieur tourne à contre-courant. Le bord supérieur du vantail inférieur chevauche le bord inférieur du supérieur et est pressé contre lui par la pression de l’eau. Dans les états ordinaires du cours d’eau, les pressions opposées maintiennent le barrage vertical et fermé, comme dans la figure de gauche, et l’eau s’écoule par l’encoche du vantail supérieur ; mais quand l’eau monte au-dessus du niveau ordinaire, la pression d’en haut, due à la plus grande surface et au plus grand bras de levier, l’emporte sur la résistance d’en bas, le vantail supérieur bascule, repoussant l’inférieur, réduisant les obstacles et ouvrant au fond un passage pour évacuer les dépôts."
});
