M507.tr(319, {
  title: "Balancier compensateur",
  lede: "Le balancier d’une bonne montre a une jante coupée en deux moitiés. Chaque moitié est faite de laiton et d’acier fixés ensemble. Quand il fait chaud, les moitiés se recourbent vers l’intérieur, et la montre garde la même heure.",
  alt: "Un balancier vu de face. Une barre droite passe de haut en bas à travers un moyeu rond, avec une petite vis à chaque bout. Du bout du haut, une lame courbe fait le tour du côté droit, et du bout du bas, une autre fait le tour du côté gauche. Chaque lame porte un bloc à peu près à mi-longueur et s’arrête avant la barre.",
  parts: {
    bar: { name: "Barre et moyeu", note: "Le milieu du balancier. Les vis à ses bouts servent à régler la montre. Les moitiés de jante sont fixées à ses bouts." },
    rim: { name: "Moitiés de jante", note: "Chaque moitié est en laiton à l’extérieur et en acier à l’intérieur, fixés ensemble. Le bout libre peut se recourber vers l’intérieur ou vers l’extérieur." },
    weights: { name: "Poids", note: "Deux petits poids sur la jante. Regarde-les se rapprocher du milieu quand il fait chaud." },
    spring: { name: "Ressort de balancier", note: "Un fin ressort spiral derrière la roue. Il ramène la roue vers le milieu, c’est pourquoi elle continue d’osciller." }
  },
  controls: { temp: { label: "Température" } },
  readouts: { plain: "Roue ordinaire", this: "Cette roue" },
  how: [
    "La roue oscille de part et d’autre sur son ressort. Change la température et regarde les bouts libres de la jante. Quand il fait chaud, ils se recourbent vers l’intérieur et rapprochent les poids du milieu. Quand il fait froid, ils s’ouvrent vers l’extérieur.",
    "La chaleur ralentit une montre ordinaire. La roue devient un peu plus grande et le ressort un peu plus faible. Une roue dont le poids est loin du centre est lente à tourner, et une roue dont le poids est près du milieu est rapide. Rapprocher les poids accélère donc de nouveau la roue. Le laiton extérieur se dilate plus que l’acier intérieur, ce qui courbe chaque moitié vers l’intérieur.",
    "Le vrai mouvement est bien trop petit pour se voir, et le modèle l’agrandit beaucoup. Essaie 5 °C, puis 35 °C, et compare la roue ordinaire à celle-ci."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le ressort, le bloc qui le tient, la plaque du fond et les dimensions sont inventés. La roue oscille bien plus lentement qu’une vraie. La courbure est rendue bien plus grande que la vraie pour que tu puisses la voir. Les valeurs affichées supposent qu’une roue ordinaire avec un ressort d’acier perd 11 secondes par jour pour chaque degré de plus, et la vraie courbure est calculée pour annuler cela au réglage le plus chaud.",
  values: { " s a day": " s par jour" },
  text: "Balancier compensateur. t, a, t’ est la barre principale du balancier, avec des vis de réglage aux bouts. t et t’ sont deux lames composées, dont l’extérieur est en laiton et l’intérieur en acier, portant des poids b, b’. Quand la chaleur augmente, ces lames sont courbées vers l’intérieur par la plus grande dilatation du laiton, et les poids sont ainsi attirés vers l’intérieur, ce qui diminue l’inertie du balancier. Quand la chaleur diminue, l’effet contraire se produit. Ce balancier compense à la fois sa propre dilatation et sa propre contraction, et celles du ressort de balancier."
});
