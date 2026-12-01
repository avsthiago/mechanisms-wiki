M507.tr(495, {
  title: "Engrenage d’Entwistle",
  lede: "Trois engrenages coniques égaux font tourner un tambour deux fois plus vite que l’arbre qui l’entraîne. Un engrenage est fixe et ne tourne jamais. Un deuxième est emporté autour de lui par l’arbre et roule dessus en passant.",
  alt: "Un arbre horizontal dans deux paliers sur un socle, avec une roue à main à son bout droit. Un engrenage conique à droite est fixé au support. Un deuxième engrenage conique est monté sur une cheville portée par un bloc au milieu de l’arbre. Un troisième engrenage conique à gauche, avec un tambour derrière, tourne librement sur l’arbre.",
  parts: {
    shaft: { name: "Arbre", note: "Tourné par la roue à main. Un bloc en son milieu tient une cheville, et la cheville emporte un engrenage dans la rotation de l’arbre." },
    fixed: { name: "Engrenage fixe", note: "Boulonné au support. Il ne tourne jamais. L’arbre le traverse librement." },
    carried: { name: "Engrenage porté", note: "Tourne sur la cheville. L’arbre l’emporte dans sa rotation, et l’engrenage fixe le fait tourner sur sa cheville en même temps." },
    drum: { name: "Engrenage du tambour", note: "Tourne librement sur l’arbre, avec un tambour sur son dos. Regarde la bande rouge sur le tambour pour compter ses tours." }
  },
  controls: { drive: { label: "Tourner à la main", options: { shaft: "L’arbre", drum: "Le tambour" } } },
  readouts: { s: "Arbre", d: "Tambour" },
  how: [
    "Tourne la roue à main. L’arbre emporte l’engrenage du milieu en cercle. Cet engrenage touche l’engrenage fixe, qui ne peut pas tourner, donc l’engrenage du milieu doit rouler dessus et tourner sur sa propre cheville.",
    "L’engrenage du tambour touche l’autre côté de l’engrenage du milieu. Il reçoit un tour parce qu’il est emporté avec l’arbre. Il reçoit un tour de plus à cause de la rotation de l’engrenage du milieu. Les deux s’additionnent, donc le tambour fait deux tours pour chaque tour de l’arbre.",
    "Cela marche aussi dans l’autre sens. Tourne le tambour à la place, et l’arbre tourne à la moitié de la vitesse du tambour, mais avec deux fois plus de force. Essaie L’arbre, puis Le tambour, et compare les valeurs affichées."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown le montre coupé par le milieu ; ici les engrenages sont entiers. Le socle, la forme des deux paliers, la bande sur la roue à main et le nombre de dents sont inventés.",
  values: {},
  keep: ["Entwistle"],
  text: "Engrenage breveté d’Entwistle. L’engrenage conique, A, est fixe. B, engrenant avec A, est monté pour tourner sur le goujon, E, fixé à l’arbre, D, et il engrène aussi avec l’engrenage conique, C, libre sur l’arbre, D. Quand un mouvement de rotation est donné à l’arbre, D, l’engrenage, E, tourne autour de A, et tourne aussi sur son propre axe, et agit ainsi sur C de deux manières, à savoir par sa rotation sur son propre axe et par sa révolution autour de A. Avec trois engrenages de même taille, l’engrenage, C, fait deux révolutions pour chacune de l’arbre, D. Cette vitesse de révolution peut cependant être variée en changeant les tailles relatives des engrenages. C est représenté avec un tambour attaché, C’. Cet engrenage peut servir pour des appareils à gouverner, pour entraîner des hélices, etc. En appliquant la puissance à C, l’action peut être inversée, et un mouvement lent de D obtenu."
});
