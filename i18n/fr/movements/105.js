M507.tr(105, {
  title: "Presse à vis",
  lede: "Une grosse vis tourne dans un écrou fixe et descend en tournant. Elle emporte un lourd bloc, appelé mouton, qui s’abat sur un flan de métal et l’écrase. Des presses de ce genre frappent les pièces de monnaie et les médailles.",
  alt: "Un solide bâti en forme de lettre C se tient sur un socle. Une épaisse vis descend à travers un anneau dans son bras du haut. Une longue barre avec une boule à chaque bout est fixée en travers du haut de la vis, et un bloc rond pend à son pied au-dessus d’un disque plat.",
  parts: {
    bar: { name: "Barre et boules", note: "La barre est la poignée. Les lourdes boules à ses bouts la font continuer à tourner une fois lancée, donc elle pousse fort." },
    screw: { name: "Vis", note: "Une épaisse vis avec un filet en spirale. Elle passe dans un écrou fixe du bâti, donc chaque tour la fait descendre d’un pas du filet." },
    ram: { name: "Mouton", note: "Un lourd bloc rond au pied de la vis. Regarde-le glisser tout droit vers le bas et écraser le flan." },
    die: { name: "Enclume et flan", note: "Le bloc plat qui ne bouge pas, et le disque de métal posé dessus. Le mouton presse le flan contre l’enclume." }
  },
  controls: { pitch: { label: "Filet", options: { f: "Fin", c: "Gros" } } },
  readouts: { t: "Vis", h: "Hauteur du mouton" },
  values: { " turns": " tours" },
  how: [
    "Pousse la barre pour la faire tourner. La vis tourne avec elle. Son filet court dans un écrou fixé au bâti, donc la vis ne peut pas simplement tourner sur place. Elle doit descendre dans l’écrou, d’un pas du filet à chaque tour.",
    "Le mouton est au pied de la vis, donc il descend tout droit sans tourner. Il s’arrête sur le flan et l’écrase. Ensuite la barre est ramenée en arrière et la vis remonte le mouton. La barre est longue, donc une petite poussée sur les boules donne une très grande poussée sur le flan.",
    "Le mouton descend toujours de la même distance. Essaie Fin, puis Gros. Compte les tours dont la vis a besoin à chaque fois, et regarde comment le filet est espacé."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le bâti, le socle, l’enclume et le flan, les dimensions et l’espacement du filet sont inventés. Brown dessine la barre qui oscille d’avant en arrière ; ici elle tourne dans un sens puis dans l’autre pour que les tours puissent être comptés. Le gros filet a deux filets côte à côte. Un guide dans le bâti a été ajouté pour que le mouton reste droit.",
  text: "Presse à vis pour frapper. Mouvement rectiligne obtenu à partir d’un mouvement circulaire."
});
