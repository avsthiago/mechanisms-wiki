M507.tr(24, {
  title: "Engrenages droits",
  lede: "Deux roues dentées passent la rotation d’un arbre au suivant. Les dents s’emboîtent, donc elles ne peuvent pas glisser. En changeant la taille d’une roue, tu peux faire tourner le second arbre plus vite ou plus lentement.",
  alt: "Deux roues dentées plates côte à côte, leurs dents emboîtées. Chacune tourne sur un court arbre qui sort d’une plaque verticale. La roue de gauche entraîne, et une bande rouge marque la roue de droite.",
  parts: {
    drive: { name: "Roue motrice", note: "Dans une vraie machine, elle est tournée par un moteur ou une roue hydraulique. Elle entraîne l’autre roue." },
    driven: { name: "Roue menée", note: "Ses dents entrent dans les creux de la roue motrice. Regarde la bande rouge pour compter ses tours." }
  },
  controls: { size: { label: "Roue menée", options: { brown: "Un peu plus grande", same: "Même taille", big: "Deux fois plus grande", small: "Deux fois plus petite" } } },
  readouts: { in: "Motrice", out: "Menée" },
  how: [
    "La roue de gauche tourne régulièrement. Ses dents poussent les dents de la roue de droite, donc cette roue tourne aussi. Les deux roues tournent toujours en sens contraires. Un signe moins dans l’affichage veut dire l’autre sens.",
    "Chaque dent de la roue motrice fait passer une dent de la roue menée au point de contact. Une roue menée avec deux fois plus de dents demande donc deux tours de la roue motrice pour faire un tour. Elle tourne deux fois moins vite, mais elle peut pousser deux fois plus fort.",
    "Essaie Même taille, puis Deux fois plus grande, puis Deux fois plus petite. Regarde la bande rouge et compte combien de fois elle fait le tour."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que les deux roues. La plaque qui tient les arbres, les tailles et le nombre de dents sont inventés. Le choix de la taille de la roue a été ajouté pour montrer ce qu’il change.",
  text: "Engrenages droits."
});
