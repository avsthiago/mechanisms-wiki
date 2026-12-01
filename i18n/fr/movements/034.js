M507.tr(34, {
  title: "Engrenage intérieur et pignon",
  lede: "Un petit engrenage tourne à l’intérieur d’une grande couronne qui a ses dents à l’intérieur. Les deux tournent dans le même sens. Plus de dents se touchent en même temps, donc la transmission peut pousser plus fort sans casser une dent.",
  alt: "Une grande couronne avec des dents sur son bord intérieur, tenue par trois galets sur une plaque debout. Un petit engrenage est à l’intérieur, près du bord gauche, ses dents prises dans celles de la couronne. Une bande rouge marque la couronne.",
  parts: {
    drive: { name: "Pignon", note: "Le petit engrenage moteur. Dans une vraie machine, un moteur le ferait tourner. Un pignon est le nom du plus petit engrenage d’une paire." },
    driven: { name: "Grand engrenage", note: "Une couronne dentée à l’intérieur, ou un engrenage ordinaire quand tu changes la commande. Regarde la bande rouge pour voir dans quel sens il tourne." }
  },
  controls: { kind: { label: "Grand engrenage", options: { ring: "Couronne intérieure", gear: "Engrenage extérieur" } } },
  readouts: { in: "Pignon", out: "Grand engrenage" },
  how: [
    "Le petit engrenage, appelé pignon, tourne. Ses dents poussent les dents à l’intérieur de la couronne, donc la couronne tourne aussi. Les deux vont dans le même sens. Un signe moins dans l’affichage voudrait dire l’autre sens.",
    "La couronne s’enroule autour du pignon, donc les deux bords restent proches plus longtemps. Cela met plus de dents en contact à la fois. Chaque dent porte moins de charge, donc des dents de même taille peuvent transmettre plus de force.",
    "Essaie Couronne intérieure, puis Engrenage extérieur. Le pignon et le grand engrenage gardent la même taille et la même vitesse, mais l’engrenage extérieur tourne dans l’autre sens. Regarde la bande rouge."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que la couronne et le pignon. La plaque, les trois galets qui tiennent la couronne, les tailles et le nombre de dents ont été inventés. L’engrenage extérieur a été ajouté pour comparer le sens de rotation.",
  values: {},
  text: "Un engrenage droit à denture intérieure et son pignon. Avec des engrenages droits ordinaires (comme celui du N° 24), le sens de rotation est opposé ; mais avec l’engrenage à denture intérieure, les deux tournent dans le même sens ; et avec la même résistance de dent, les engrenages peuvent transmettre une force plus grande, parce que plus de dents sont engagées."
});
