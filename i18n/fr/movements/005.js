M507.tr(5, {
  title: "Courroie avec poulie tendeuse",
  lede: "Deux poulies sont reliées par une courroie un peu trop lâche. Une petite poulie sur un levier peut être appuyée contre elle. Appuyée, elle tend la courroie et la poulie du haut tourne. Relâchée, la courroie pend mollement et la poulie du haut s’arrête.",
  alt: "Deux poulies à rayons, l’une au-dessus de l’autre, reliées par une courroie plate ouverte. À gauche, une petite poulie sur un levier muni d’une poignée appuie sur la courroie vers l’intérieur.",
  parts: {
    drive: { name: "Poulie motrice", note: "La poulie du bas. Un moteur la fait tourner en permanence." },
    driven: { name: "Poulie menée", note: "La poulie du haut. Elle ne tourne que si la courroie est tendue. Regarde son rayon foncé." },
    jockey: { name: "Poulie tendeuse", note: "Une petite poulie sur un levier. Pousse la poignée et elle presse la courroie vers l’intérieur. Regarde-la reprendre le mou de la courroie." },
    belt: { name: "Courroie", note: "Une boucle plate en cuir. Elle est un peu trop longue pour être tendue toute seule. Regarde la marque rouge faire le tour." }
  },
  controls: { press: { label: "Pousser sur la poignée", presets: { "0": "Relâcher", "0.5": "À moitié", "1": "Enfoncée" } } },
  readouts: { in: "Poulie du bas", out: "Poulie du haut", belt: "Courroie" },
  how: [
    "La poulie du bas tire la courroie, et la courroie tire la poulie du haut. Cela ne marche que si la courroie adhère aux deux poulies. Une courroie lâche glisse dessus.",
    "La courroie est faite un peu trop longue. Quand la petite poulie est enfoncée, elle plie la courroie vers l’intérieur et reprend la longueur en trop. La courroie est alors tendue et adhère. Quand on la relâche, la longueur en trop pend mollement de l’autre côté.",
    "Essaie relâcher, puis à moitié, puis enfoncée. À moitié, la courroie est encore un peu lâche et glisse, donc la poulie du haut tourne lentement. Regarde la bosse à droite rétrécir quand la vitesse monte."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Les tailles, le bâti et le levier qui porte la petite poulie sont inventés. Brown ne montre pas où le levier pivote. Une vraie courroie lâche pend des deux côtés ; ici, tout le mou est montré du côté droit.",
  values: { "Tight": "Tendue", "Slipping": "Glisse", "Slack": "Lâche" },
  text: "Ressemble à 1, avec en plus une poulie tendeuse mobile, B. Quand cette poulie est appuyée contre la courroie pour reprendre le mou, la courroie transmet le mouvement de l’une des grandes poulies à l’autre ; mais quand elle ne l’est pas, la courroie est si lâche qu’elle ne transmet pas le mouvement."
});
