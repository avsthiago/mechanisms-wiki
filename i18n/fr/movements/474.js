M507.tr(474, {
  title: "Éolipyle de Héron",
  lede: "Une boule creuse tourne sur deux tuyaux au-dessus d’une marmite d’eau bouillante. La vapeur remplit la boule et jaillit de bras coudés, et la boule tourne dans l’autre sens. Elle a été faite dans l’Égypte ancienne, il y a plus de 2000 ans, et on l’appelle souvent la première machine à vapeur.",
  alt: "Une marmite ronde avec un couvercle, posée sur quatre pieds courbes au-dessus d’un petit feu. Deux tuyaux droits montent du couvercle et tiennent une boule entre eux. Quatre bras coudés sortent autour de la boule, et de la vapeur s’échappe de leurs bouts.",
  parts: {
    pot: { name: "Chaudière", note: "Une marmite fermée pleine d’eau au-dessus du feu. La vapeur n’a nulle part où aller sauf dans les deux tuyaux." },
    ball: { name: "Boule", note: "Creuse et libre de tourner sur les bouts des deux tuyaux. La vapeur la remplit des deux côtés." },
    arms: { name: "Bras coudés", note: "De courts tuyaux avec un coude à angle droit au bout. Chacun projette de la vapeur de côté, le long du cercle. Regarde l’anneau rouge sur l’un d’eux pour compter les tours." },
    fire: { name: "Feu", note: "Il chauffe l’eau. Un plus grand feu produit la vapeur plus vite, donc la vapeur à l’intérieur pousse plus fort." }
  },
  controls: { fire: { label: "Feu", options: { low: "Faible", high: "Fort" } } },
  speed: false,
  readouts: { w: "Boule", p: "Vapeur" },
  how: [
    "Le feu fait bouillir l’eau dans la marmite fermée. La vapeur monte dans les deux tuyaux et entre dans la boule. Sa seule sortie passe par les bras coudés, donc elle jaillit de leurs bouts en quatre jets.",
    "Quand un jet de vapeur est chassé d’un bras, le bras est poussé en arrière dans l’autre sens. Cette poussée s’appelle la réaction. Les quatre jets sont dirigés dans le même sens de rotation, donc les quatre poussées font tourner la boule dans le sens opposé. La boule accélère jusqu’à ce que l’air et le frottement sur les tuyaux la retiennent aussi fort que les jets la poussent.",
    "Regarde-la démarrer à l’arrêt pendant que la vapeur se forme. Essaie ensuite un feu faible et un feu fort, et compare la vitesse à laquelle l’anneau rouge fait le tour."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le feu sous la marmite, le nombre de bras et toutes les dimensions sont inventés. Les valeurs de la vapeur ne sont qu’une indication. La façon dont la boule accélère est simplifiée : une poussée régulière des jets contre une résistance qui grandit avec la vitesse.",
  values: { " rpm": " tr/min", " kPa": " kPa" },
  keep: ["kPa"],
  text: "Éolipyle ou jouet à vapeur de Héron, décrit par Héron d’Alexandrie, 130 ans avant J.-C., et regardé aujourd’hui comme la première machine à vapeur, dont on peut considérer qu’il représente la forme rotative. Du vase inférieur, ou chaudière, s’élèvent deux tuyaux conduisant la vapeur au vase globulaire supérieur, et formant des pivots sur lesquels ledit vase est amené à tourner, dans le sens des flèches, par l’échappement de la vapeur par plusieurs bras coudés. Il fonctionne sur le même principe que le moulin de Barker, 438 de ce tableau."
});
