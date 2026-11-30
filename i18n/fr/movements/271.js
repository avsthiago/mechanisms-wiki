M507.tr(271, {
  title: "Levier à deux cliquets sur une barre à rochet",
  lede: "Un levier oscille de part et d’autre. Deux petits cliquets y sont suspendus et s’accrochent aux dents d’une longue barre. Un cliquet tire la barre à la montée et l’autre la tire à la descente. Ainsi la barre avance presque sans s’arrêter.",
  alt: "Une longue barre plate à fines dents de scie repose sur une table basse. À droite, un haut montant porte un levier dont le long manche monte en biais vers la droite. Deux longs cliquets pendent du levier et longent la barre, leurs pointes sur les dents. À l’extrémité gauche, une bande va de la barre à une petite bobine.",
  parts: {
    lever: { name: "Bras oscillant", note: "Il oscille autour d’une cheville du montant. Une main sur le long manche le fait bouger. Les deux cliquets y sont suspendus, l’un au-dessus de la cheville et l’autre au-dessous." },
    pawls: { name: "Deux cliquets", note: "Deux longs cliquets. Regarde-les : pendant que l’un tire une dent, l’autre glisse en arrière sur les dents, puis ils échangent leurs rôles." },
    bar: { name: "Barre à rochet", note: "Une barre à dents de scie. Chaque dent a une longue pente et une petite face raide. Les marques rouges montrent de combien elle a avancé." },
    reel: { name: "Bande et bobine", note: "Une bande est fixée au bout de la barre et va jusqu’à une petite bobine. La bobine tourne quand on tire la bande." }
  },
  controls: { swing: { label: "Amplitude du levier", options: { "0.22": "Petite", "0.34": "Moyenne", "0.46": "Grande" } } },
  readouts: { bar: "Barre", lever: "Levier", who: "Tire" },
  speed: { label: "Vitesse d’oscillation", unit: " tr/min" },
  how: [
    "Regarde le levier osciller autour de sa cheville. Un cliquet est suspendu à un point au-dessus de la cheville et l’autre à un point au-dessous. Quand le levier tourne, les deux points vont en sens contraires : l’un va vers la gauche pendant que l’autre va vers la droite.",
    "Le cliquet poussé vers la droite s’accroche à une dent par sa face raide et entraîne la barre avec lui. Au même moment, l’autre cliquet est ramené vers la gauche. Il remonte la longue pente d’une dent et retombe dans le creux suivant. Quand le levier revient, les deux échangent leurs rôles. Ainsi la barre est tirée dans les deux sens et ne s’arrête qu’un instant, pendant que les cliquets s’échangent.",
    "Essaie les trois amplitudes. Avec une petite amplitude, chaque cliquet tire la barre d’une dent environ. Avec une grande amplitude, il en tire plusieurs, et la barre va plus vite."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre une barre sur une table, un montant avec un levier, deux longs cliquets et une bobine. La table, le montant, le socle, les brides, la place des chevilles, la taille des dents et les amplitudes du levier sont inventés. La barre est montrée comme une bande sans fin : seules ses dents et ses marques rouges glissent, donc elle ne finit jamais. Le dessin de Brown ne dit pas dans quel sens la barre avance. Ici elle va vers la droite et tire la bande hors de la bobine.",
  values: { " teeth": " dents", "None": "Aucun", "Both": "Les deux", "Upper pawl": "Cliquet du haut", "Lower pawl": "Cliquet du bas" },
  text: "En faisant vibrer le levier auquel sont fixés les deux cliquets, on donne à la barre à rochet un mouvement rectiligne presque continu."
});
