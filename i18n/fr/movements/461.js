M507.tr(461, {
  title: "Gouttières oscillantes",
  lede: "Un cadre de tuyaux pend comme un pendule, le pied dans l’eau. Chaque oscillation fait monter l’eau à l’intérieur d’un cran. Après quelques oscillations, elle se déverse en haut, sans pompe ni roue.",
  alt: "Six tuyaux horizontaux empilés les uns au-dessus des autres, chacun avec une boîte à son bout droit. De longs tuyaux en pente les croisent par derrière et relient les boîtes en deux chemins en zigzag. Les bouts les plus bas plongent dans un bassin et l’eau se déverse d’un bec en haut à gauche.",
  parts: {
    pipe: { name: "Tuyaux", note: "Six tuyaux horizontaux et six en pente, reliés en deux chemins en zigzag. Ils sont dessinés ouverts pour que tu voies l’eau à l’intérieur." },
    box: { name: "Boîtes", note: "Une boîte se trouve à chaque coude du zigzag. L’eau attend ici que le tuyau suivant penche vers le bas." },
    flap: { name: "Clapets", note: "Une petite porte à l’entrée de chaque boîte. L’eau la pousse pour entrer. Elle retombe ensuite et se ferme, donc l’eau ne peut pas revenir. Regarde-les s’ouvrir." },
    scoop: { name: "Écopes", note: "Des coupes ouvertes aux deux bouts du bas. Chacune plonge dans le bassin, se remplit et ressort pendant l’oscillation." },
    bar: { name: "Barre de pendule", note: "La barre qui porte tous les tuyaux. Elle pend à une cheville et oscille de gauche à droite." }
  },
  controls: { swing: { label: "Amplitude de l’oscillation", presets: { "14": "Trop petite", "26": "Suffisante", "32": "Grande" } } },
  speed: { label: "Oscillations", unit: " par min" },
  readouts: { tilt: "Inclinaison", out: "Eau remontée" },
  how: [
    "Les tuyaux forment deux chemins en zigzag qui montent du bassin jusqu’en haut. Quand le cadre pend immobile, tous les tuyaux montent en pente, donc l’eau à l’intérieur reste où elle est.",
    "Quand le cadre oscille d’un côté, les tuyaux horizontaux penchent vers la gauche. L’eau y coule jusque dans les boîtes de gauche. Quand il revient, ce sont les tuyaux en pente qui penchent vers le bas, et l’eau continue vers les boîtes de droite. Un clapet dans chaque boîte l’empêche de revenir. Donc chaque oscillation complète fait monter l’eau de deux tuyaux.",
    "Essaie Trop petite. Les tuyaux ne penchent jamais au-delà de l’horizontale, donc aucune eau ne monte. Essaie ensuite Grande et regarde les clapets s’ouvrir."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre le cadre à une extrémité de son oscillation, et le modèle commence de la même façon. La cheville où il pend, le support, les deux plateaux de récupération, le bassin et l’amplitude de l’oscillation sont inventés. Une main devrait pousser le cadre pour l’entretenir, et cela n’est pas montré. Les tuyaux et les boîtes sont ouverts sur le devant, et l’eau est dessinée en points.",
  values: { " L": " L" },
  text: "Pendules ou gouttières oscillantes pour élever l’eau par leurs mouvements pendulaires. Les extrémités du bas sont des écopes, et celles du haut des tuyaux ouverts ; les angles intermédiaires sont formés de boîtes (avec un clapet), chacune reliée à deux branches de tuyau."
});
