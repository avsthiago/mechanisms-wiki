M507.tr(451, {
  title: "Pompe foulante avec chambre à air",
  lede: "Une pompe foulante ne pousse l’eau dehors que pendant la descente, donc l’eau sort par jets. Ici, l’eau va d’abord dans un dôme fermé où de l’air est emprisonné. L’air comprimé continue de pousser pendant que le piston remonte, et l’eau coule de façon régulière.",
  alt: "Une pompe coupée en deux. Un piston plein coulisse dans un tube ouvert en haut, à droite, actionné par un levier sur un support courbe. Un passage va du fond du tube jusqu’à un clapet articulé sous un grand dôme rond, à gauche. Un tuyau descend par le haut du dôme et un second tuyau sort par le côté et remonte. Des points bleus montrent l’eau, avec de l’air au-dessus d’elle dans le dôme.",
  parts: {
    handle: { name: "Levier et tige", note: "Pousse le bout en forme de boule vers le bas, et la tige et le piston descendent." },
    piston: { name: "Piston", note: "Il est plein, avec une bande de cuir autour. Il aspire l’eau en montant et la pousse dehors en descendant." },
    valves: { name: "Soupapes", note: "Un couvercle au fond du tube laisse entrer l’eau du puits. Un clapet articulé sous le dôme la laisse entrer dans le dôme et l’empêche de revenir. Regarde les marques rouges." },
    air: { name: "Chambre à air", note: "Un dôme fermé avec de l’air emprisonné en haut. L’eau comprime l’air, et l’air pousse l’eau dehors par les deux tuyaux de sortie." },
    body: { name: "Corps de pompe", note: "Le tube où coulisse le piston, le tuyau venant du puits et le passage jusqu’au dôme." }
  },
  controls: { air: { label: "Air dans le dôme", presets: { "10": "Un peu", "50": "La moitié", "100": "Plein" } } },
  readouts: { q: "Débit", s: "Course", p: "Air" },
  speed: { label: "Coups", unit: " par min" },
  closed: "Pompe",
  how: [
    "Regarde le piston descendre. Il pousse l’eau le long du passage, au-delà du clapet, jusque dans le dôme. L’eau ne peut pas sortir assez vite, donc elle monte dans le dôme et comprime l’air au-dessus d’elle.",
    "Quand le piston remonte, le clapet se ferme. L’air comprimé se détend et continue de pousser l’eau hors des deux tuyaux, donc les jets baissent à peine entre deux coups. Après quelques coups, l’air se stabilise à une compression constante, et l’eau monte et descend très peu dans le dôme.",
    "Beaucoup d’air agit comme un coussin mou. Peu d’air est dur, donc il se comprime et se détend vite. Essaie le dôme plein, puis avec un peu d’air, et regarde les jets se mettre à sortir par à-coups. Choisis Fermée pour voir la pompe comme elle est vue de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui est une coupe. La moitié avant de la pompe est retirée pour que tu voies l’intérieur. Le passage jusqu’au dôme est dessiné comme un simple tuyau, et la taille du dôme est laissée de côté. Les dimensions, la forme des soupapes, la facilité avec laquelle l’eau quitte les tuyaux et la taille inventée utilisée pour les litres ne viennent pas du livre. Les tuyaux sont coupés courts, et le modèle commence avec la pompe pleine d’eau et l’air déjà comprimé.",
  values: { " L": " L", " bar": " bar", "Up": "Montée", "Down": "Descente", "Stopped": "À l’arrêt" },
  keep: ["bar"],
  text: "Pompe foulante, comme la précédente, avec en plus une chambre à air à la sortie, pour produire un débit constant. La sortie de la chambre à air est montrée à deux endroits, à chacun desquels on peut prendre de l’eau. L’air est comprimé par l’eau pendant la course descendante du piston, puis il se détend et chasse l’eau hors de la chambre pendant la course montante."
});
