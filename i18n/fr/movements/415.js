M507.tr(415, {
  title: "Levier à deux cliquets de Dickson",
  lede: "Un levier oscille de part et d’autre à l’intérieur d’une roue et la fait tourner pas à pas. Deux petits crochets, appelés cliquets, sur le levier appuient à l’intérieur de la jante, un pour chaque sens. Une petite manivelle en soulève un et laisse descendre l’autre, donc on peut envoyer la roue dans les deux sens.",
  alt: "Une grande roue à rayons vue de face, sa jante ouverte à l’avant. À l’intérieur, un levier en T pend à l’arbre de la roue. Deux longs cliquets sont articulés sur le levier près de l’arbre : celui de droite appuie à l’intérieur de la jante et celui de gauche est soulevé. Une petite manivelle au-dessus de l’arbre tient un cordon vers chaque cliquet. Une tige part du pied du levier jusqu’à une manivelle à droite.",
  parts: {
    lever: { name: "Levier", note: "Il pend librement sur l’arbre de la roue et est balancé de part et d’autre par la tige à son pied." },
    wheel: { name: "Roue", note: "Fixée à l’arbre. Elle n’a pas de dents : les cliquets serrent l’intérieur lisse de sa jante. Regarde la marque rouge sur la jante." },
    pawls: { name: "Cliquets", note: "Deux cliquets articulés sur le levier. Celui qui est baissé se coince contre la jante dans un sens et glisse dans l’autre." },
    switch: { name: "Commutateur et cordons", note: "Une petite manivelle avec un cordon vers chaque cliquet. La tourner soulève un cliquet de la jante et laisse descendre l’autre." },
    drive: { name: "Manivelle et tige", note: "Elles représentent ce qui balance le levier. Un tour de manivelle fait osciller le levier une fois dans un sens et une fois dans l’autre." }
  },
  controls: { dir: { label: "La roue tourne", options: { ccw: "Sens inverse des aiguilles", cw: "Sens des aiguilles" } } },
  readouts: { l: "Levier", w: "Roue tournée" },
  how: [
    "La manivelle balance le levier dans un sens, puis dans l’autre. Le cliquet qui est baissé appuie son bout à l’intérieur de la jante. À une course, la roue tourne avec le levier. Au retour, la roue reste immobile et le cliquet glisse sur la jante.",
    "Le cliquet se dresse presque droit à partir de l’arbre, en penchant un peu. Quand le levier oscille dans le sens qui le redresserait, il devrait s’allonger pour tenir, donc il se coince fort contre la jante et entraîne la roue. Oscille dans l’autre sens et il se couche et glisse. Chaque cliquet penche dans le sens opposé, donc chacun entraîne la roue dans son propre sens.",
    "Essaie Sens inverse des aiguilles, puis Sens des aiguilles. Regarde la petite manivelle du levier basculer : ses cordons soulèvent un cliquet et laissent descendre l’autre, et les pas de la roue changent de sens."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les rayons, la manivelle et la tige qui balancent le levier, la plaque arrière, les tailles et l’inclinaison des cliquets ont été inventés. Le cordon de Brown va d’un cliquet à l’autre en passant sur la petite manivelle. Ici, il est montré sous la forme de deux cordons partant du bouton de la manivelle. La jante est lisse, comme le dit Brown, donc les cliquets l’agrippent en frottant. On suppose que la roue reste en place pendant que le levier revient.",
  text: "Dispositif breveté de P. Dickson pour convertir un mouvement oscillant en mouvement circulaire intermittent, dans l’un ou l’autre sens. Le mouvement oscillant est communiqué au levier, A, muni de deux cliquets, B et C, articulés sur son côté supérieur, près de l’arbre de la roue, D. Une petite manivelle, E, sur le côté supérieur du levier, A, est reliée par un cordon à chacun des cliquets, de sorte que lorsque le cliquet, C, est mis en contact avec l’intérieur de la jante de la roue, D, il la déplace dans un sens, et le cliquet, B, est hors prise. Le mouvement de la roue, D, peut être inversé en soulevant le cliquet, C, qui était en prise, et en faisant entrer en prise le cliquet opposé au moyen de la manivelle, E."
});
