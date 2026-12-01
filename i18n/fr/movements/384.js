M507.tr(384, {
  title: "Hélicographe",
  lede: "Une petite roue tourne autour d’une épingle plantée dans le papier et dessine une spirale. La roue est montée sur une vis, donc chaque fois qu’elle roule, elle avance aussi le long de la vis. Cela l’éloigne lentement de l’épingle, ou l’en rapproche.",
  alt: "Une épingle à tête plate est plantée dans une feuille de papier. Une tige filetée est fixée à une plaque sur l’épingle et repose à plat au-dessus du papier. Près de son bout éloigné, une petite roue au bord moleté, tenue par un écrou, repose sur le papier.",
  parts: {
    pin: { name: "Épingle centrale", note: "Plantée dans le papier, elle ne bouge pas. Tout le reste tourne autour d’elle." },
    arm: { name: "Tige filetée", note: "Une tige avec un filet de vis, fixée à une plaque qui tourne sur l’épingle. Elle ne tourne pas sur sa propre longueur." },
    wheel: { name: "Roue et écrou", note: "La roue est vissée sur la tige. Elle roule sur le papier, et en tournant elle avance le long du filet. Regarde la bande rouge pour la voir tourner." },
    paper: { name: "Papier", note: "Du papier de transfert coloré est posé face vers le bas dessus, donc la roue qui appuie laisse une ligne." }
  },
  controls: { pitch: { label: "Filet de la tige", options: { "3": "Fin", "6": "Gros" } } },
  speed: { label: "Vitesse de rotation" },
  readouts: { n: "Tours", r: "Distance à l’épingle", g: "Écart des lignes" },
  viewLabels: { top: "Papier" },
  how: [
    "Pousse la tige autour de l’épingle et la roue roule sur le papier. La roue est vissée sur la tige comme un écrou sur un boulon. Pendant qu’elle roule, elle avance donc aussi le long de la tige. La ligne qu’elle laisse n’est pas un cercle mais une spirale.",
    "Plus la roue est loin de l’épingle, plus son tour est long, et plus elle tourne de fois. Plus de tours veut dire plus de filet, donc elle s’éloigne davantage à chaque fois. C’est pourquoi les écarts entre les lignes s’élargissent vers l’extérieur. Tourne la tige dans l’autre sens et la roue revient vers l’intérieur le long de la même spirale.",
    "Le filet règle de combien la roue avance à chaque tour sur elle-même. Essaie Fin, puis Gros, et compare l’écartement des lignes."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les dimensions de la roue, de la tige et du filet ont été inventées. La tige est tournée pour toi, jusqu’au bout du filet puis en arrière. La ligne tracée apparaît là où la roue touche ; le papier de transfert lui-même est omis.",
  values: {},
  text: "Hélicographe, ou instrument pour décrire des hélices. La petite roue, en tournant autour du point central fixe, décrit une volute ou spirale en se déplaçant le long de l’axe fileté dans un sens ou dans l’autre, et la transmet au papier à dessin sur lequel est posé du papier de transfert, côté coloré vers le bas."
});
