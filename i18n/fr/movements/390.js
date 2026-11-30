M507.tr(390, {
  title: "Levier, deux courroies et rochets",
  lede: "Un levier fait osciller une demi-roue d’avant en arrière. Deux courroies rondes transmettent l’oscillation à deux petites poulies. Par deux rochets, les deux courses font tourner un volant d’inertie dans le même sens, donc l’oscillation devient une rotation régulière.",
  alt: "Un levier horizontal sur un pivot central, avec une demi-roue pendue dessous. Deux courroies rondes vont de la demi-roue à deux petites poulies sur l’arbre d’un grand volant d’inertie à rayons. Une courroie va droit, l’autre est croisée. Une petite roue à rochet dentée avec un cliquet se trouve devant les poulies.",
  parts: {
    lever: { name: "Levier et demi-roue", note: "Il oscille sur le pivot au milieu du levier. Les courroies sont attachées aux bouts de la demi-roue." },
    belts: { name: "Courroies rondes", note: "La courroie de devant va droit, donc sa poulie tourne dans le même sens que la demi-roue. La courroie de derrière est croisée, donc sa poulie tourne dans l’autre sens." },
    pulleys: { name: "Poulies et cliquets", note: "Deux poulies, libres sur l’arbre, portant chacune un petit crochet, appelé cliquet. Elles ne font qu’osciller d’avant en arrière." },
    shaft: { name: "Volant d’inertie et rochets", note: "Le volant et les deux roues à rochet dentées sont fixés sur l’arbre. Regarde le rayon rouge : il tourne toujours dans le même sens." }
  },
  controls: { fly: { label: "Volant d’inertie", options: { heavy: "Lourd", light: "Léger" } } },
  speed: { label: "Vitesse d’oscillation", unit: " par min" },
  readouts: { lev: "Levier", fw: "Volant d’inertie", dr: "Qui pousse" },
  how: [
    "Pousse un bout du levier vers le bas et la demi-roue oscille. Les courroies sont attachées à ses bouts, donc un côté de chaque courroie est tiré et l’autre est lâché. Les deux poulies tournent, mais en sens opposés, parce qu’une courroie est croisée.",
    "Chaque poulie porte un cliquet qui repose sur une roue à rochet dentée fixée à l’arbre. Quand sa poulie tourne dans le sens des aiguilles d’une montre, le cliquet pousse une dent et fait tourner l’arbre. Quand elle revient, le cliquet glisse simplement sur les dents. À chaque course, une des deux poulies tourne dans le sens des aiguilles d’une montre, donc l’arbre est poussé dans les deux sens du levier.",
    "Entre les poussées, le volant entretient seul la rotation de l’arbre. Essaie Lourd, puis Léger, et regarde la vitesse du volant. Un léger ralentit entre les courses ; un lourd s’en aperçoit à peine."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque arrière, les chevilles de pivot, les dimensions et le nombre de dents des rochets ont été inventés. Le second rochet et son cliquet se trouvent derrière la poulie arrière, hors de vue de face. Les courroies sont ici des cordons ronds et ne glissent pas. Le volant ralentit un peu par frottement entre les poussées.",
  values: { "front": "devant", "back": "derrière", "neither": "aucune" },
  text: "Dispositif pour convertir un mouvement oscillant en mouvement rotatif. La pièce semi-circulaire, A, est attachée à un levier qui travaille sur un point d’appui, a, et porte fixés à elle les bouts de deux bandes, C et D, qui passent autour de deux poulies, libres sur l’arbre du volant, B. La bande C est ouverte, et la bande D croisée. Les poulies portent des cliquets qui s’engagent dans deux roues à rochet fixées à l’arbre du volant. Un cliquet agit sur sa roue à rochet quand la pièce A tourne dans un sens, et l’autre quand ladite pièce tourne dans l’autre sens, et l’on obtient ainsi un mouvement de rotation continu de l’arbre."
});
