M507.tr(73, {
  title: "Entraînement à rochet et ressort",
  lede: "Une roue tourne tout le temps, mais la roue dentée devant elle n’avance que d’une seule dent à chaque tour. Un doigt élastique de la roue qui tourne est pressé dans les dents par un fort ressort fixe. Cela donne un petit pas sûr une fois par tour.",
  alt: "Un grand disque rond avec une roue dentée plus petite devant lui, sur le même arbre. Un mince ressort courbe est fixé au disque près de son bord, avec un bout en crochet. Un ressort courbe plus fort se dresse depuis un bloc fixe en bas à gauche, et son extrémité repose dans les dents.",
  parts: {
    drive: { name: "Roue menante", note: "Le grand disque. Il tourne librement sur l’arbre et emporte avec lui le doigt élastique." },
    wheel: { name: "Roue à rochet", note: "Une roue à dents inclinées, appelée rochet. Elle est fixée à l’arbre. Regarde la dent rouge avancer pas à pas." },
    finger: { name: "Doigt élastique", note: "Un mince ressort coudé fixé à la roue menante. Seul, il reste à l’écart des dents. Regarde son bout en crochet." },
    spring: { name: "Fort ressort", note: "Fixé au bloc. Il presse le doigt dans les dents quand celui-ci passe. Son extrémité repose aussi dans les dents pour que la roue ne puisse pas reculer." }
  },
  controls: { dir: { label: "Fais tourner la roue menante", options: { fwd: "Vers l’avant", back: "Vers l’arrière" } } },
  readouts: { turns: "Roue menante", teeth: "Roue à rochet" },
  how: [
    "Le grand disque tourne tout le temps et emporte avec lui le mince doigt élastique. Presque tout le tour, le bout en crochet du doigt reste à l’écart des dents. La roue à rochet reste immobile.",
    "À gauche, le doigt glisse sous le fort ressort. Le fort ressort est bien plus raide, donc il presse le bout du doigt dans un creux entre les dents. Le bout pousse alors une dent, et la roue à rochet tourne avec le disque. Dès que le bout dépasse l’extrémité du fort ressort, le doigt se détend et la roue à rochet s’arrête. L’extrémité du fort ressort tombe dans les dents et la tient en place.",
    "Ainsi la roue à rochet avance d’une dent à chaque tour du disque. Essaie Vers l’arrière. Le bout est toujours pressé dans les dents, mais maintenant il glisse sur les pentes, et la roue à rochet ne bouge pas du tout."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque, la base, les tailles et le nombre de dents ont été inventés. L’extrémité du fort ressort est un peu plus recourbée que sur le dessin, pour pouvoir reposer dans les dents. Le bout du doigt est large, pour que le fort ressort puisse appuyer dessus pendant que le reste du doigt passe derrière.",
  values: { " turn": " tour", " turns": " tours", " tooth": " dent", " teeth": " dents" },
  text: "À la roue menante, D, est fixé un ressort coudé, B ; un autre ressort, C, est fixé à un support fixe. Quand la roue D tourne, le ressort B passe sous le fort ressort C, qui le presse dans une dent de la roue à rochet, A, que l’on fait ainsi tourner. Le ressort d’encliquetage, B, étant libéré à sa sortie du fort ressort C, laisse la roue A au repos jusqu’à ce que D ait fait une autre révolution. Le ressort C sert d’arrêt."
});
