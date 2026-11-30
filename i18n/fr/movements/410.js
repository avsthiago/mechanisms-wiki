M507.tr(410, {
  title: "Jauge de bissection",
  lede: "Deux blocs s’appuient contre les deux côtés d’une planche, un de chaque côté. Une pointe acérée placée entre eux reste toujours exactement à mi-chemin. Fais glisser la jauge le long de la planche et la pointe raye une ligne au milieu.",
  alt: "Une planche de bois posée à plat avec une longue traverse en travers. Un bloc se dresse contre chaque côté de la planche et la barre passe à travers les deux. Deux courts bras plats vont des blocs à une pointe acérée posée sur la planche, entre eux.",
  parts: {
    bar: { name: "Traverse", note: "Une longue barre carrée posée en travers de la planche. Le bloc de gauche y est fixé. Le bloc de droite glisse le long de la barre." },
    cheek: { name: "Deux blocs", note: "Ils appuient contre les deux côtés de la planche. Celui de droite a une vis sur le dessus pour le bloquer." },
    arms: { name: "Deux courts bras", note: "Tous deux ont la même longueur. Chacun tourne sur une cheville dans un bloc, et les deux se rejoignent à la pointe de marquage." },
    point: { name: "Pointe de marquage", note: "Une pointe acérée là où les bras se rejoignent. Regarde-la. Elle reste à mi-chemin entre les blocs et raye la ligne rouge." }
  },
  controls: { board: { label: "Planche", options: { wide: "Large", narrow: "Étroite", taper: "Effilée" } } },
  speed: { label: "Vitesse", unit: " cycles par min" },
  readouts: { w: "Largeur de la planche", l: "Écart gauche", r: "Écart droit" },
  how: [
    "Regarde les deux courts bras. Ils ont la même longueur et chacun tourne sur une cheville dans un des blocs. Ils se rejoignent à la pointe acérée.",
    "Deux bras égaux réunis en un point forment toujours un triangle à deux côtés égaux. La pointe doit donc se trouver à mi-chemin entre les deux chevilles. Peu importe l’écart entre les blocs. Si le bloc de droite s’éloigne, les bras s’ouvrent et la pointe se déplace pour rester au milieu.",
    "Essaie la planche large, puis l’étroite. La pointe est à mi-chemin les deux fois. Essaie ensuite la planche effilée. Le bloc glisse vers l’intérieur quand la planche se rétrécit, et la ligne tracée est oblique."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La planche est plate et longue, avec des bouts droits au lieu de bouts déchirés. Les blocs sont entaillés là où les bras y entrent, et les bras sont de simples barres. Pour la planche effilée, le bloc de droite peut tourner pour que sa face reste à plat sur le bord oblique, comme le dit Brown. Les tailles ont été inventées.",
  text: "Jauge de bissection. De deux joues parallèles sur la traverse, l’une est fixe et l’autre réglable, tenue par une vis à molette. Dans chaque joue est centrée l’une de deux courtes barres de même longueur, réunies par un pivot, qui portent une pointe acérée pour marquer. Cette pointe se trouve toujours en position centrale entre les joues, quelle que soit leur distance, de sorte que tout solide à côtés parallèles auquel les joues sont ajustées peut être divisé en deux d’un bout à l’autre en tirant la jauge le long de lui. Les solides dont les côtés ne sont pas parallèles peuvent être divisés de la même manière, en laissant une joue libre mais en la gardant en contact avec le solide."
});
