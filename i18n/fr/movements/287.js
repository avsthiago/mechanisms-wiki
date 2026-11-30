M507.tr(287, {
  title: "Régulateur à ressorts",
  lede: "Deux boules sont fixées au milieu de deux ressorts d’acier arqués qui tournent avec un axe. Quand la vitesse monte, les boules tirent les ressorts plus loin vers l’extérieur. Les ressorts raccourcissent d’un bout à l’autre, donc ils soulèvent un manchon qui peut commander la soupape de vapeur de la machine.",
  alt: "Un axe vertical avec un collier près du haut et un manchon coulissant près du bas. Deux ressorts plats bombent vers l’extérieur entre le collier et le manchon, comme les côtés d’un tonneau. Une boule aplatie est posée au milieu de chaque ressort. Une bague dans une gorge du manchon actionne un levier sur un montant.",
  parts: {
    drive: { name: "Axe et collier du haut", note: "La machine fait tourner l’axe. Le collier du haut y est fixé et tient les bouts supérieurs des ressorts." },
    springs: { name: "Ressorts", note: "Des lames d’acier plates, arquées vers l’extérieur. Elles se plient davantage quand les boules tirent, et reviennent quand la traction diminue." },
    balls: { name: "Boules", note: "Fixées au milieu de chaque ressort. Regarde-les s’écarter et monter quand la vitesse augmente." },
    sleeve: { name: "Manchon coulissant", note: "Il glisse de haut en bas sur l’axe et tient les bouts inférieurs des ressorts. Il tourne avec eux." },
    lever: { name: "Bague et levier", note: "La bague est dans la gorge du manchon et ne tourne pas. Elle déplace le levier, qui irait à la soupape de vapeur." }
  },
  controls: { k: { label: "Ressorts", options: { soft: "Souples", mid: "Moyens", stiff: "Raides" } } },
  speed: { label: "Vitesse de la machine", unit: " tr/min" },
  readouts: { out: "Boules écartées", lift: "Manchon monté" },
  how: [
    "La machine fait tourner l’axe. Les ressorts et les boules tournent avec lui. Les objets qui tournent cherchent à s’échapper vers l’extérieur, donc les boules tirent le milieu de chaque ressort loin de l’axe.",
    "Un ressort ne peut pas s’allonger. Donc, quand son milieu s’arque plus loin vers l’extérieur, ses deux bouts doivent se rapprocher. Le bout du haut est fixe, donc le manchon du bas est tiré vers le haut. Quand la machine ralentit, les ressorts se redressent et repoussent le manchon vers le bas. La bague et le levier transmettent ce mouvement de haut en bas à la soupape de vapeur.",
    "Monte et descends le curseur de vitesse et regarde les boules et le manchon. Puis essaie des ressorts souples. Ils laissent les boules s’écarter à une vitesse plus basse. Des ressorts raides les retiennent jusqu’à ce que la machine tourne plus vite."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre deux ressorts, donc il y en a deux ici. Le sol, le palier, la bague, le levier et son montant sont inventés. Chaque ressort est dessiné comme une demi-onde dont la longueur ne change jamais. Sa raideur est calculée comme s’il ne faisait que plier, ce qui est assez proche pour de petits changements de son arc. Le poids des boules et du manchon, la force des ressorts et le frottement qui calme le mouvement ont été choisis pour que l’ensemble paraisse juste. Des butées empêchent les ressorts de se redresser tout à fait ou de s’arquer trop.",
  values: {},
  text: "Régulateur de Pickering. Les boules sont attachées à des ressorts dont le bout supérieur est fixé à un collier calé sur l’axe, et le bout inférieur à un collier du manchon coulissant. Les ressorts cèdent en juste mesure à la force centrifuge des boules, et soulèvent le manchon ; et à mesure que la force centrifuge diminue, ils ramènent les boules vers l’axe et abaissent le manchon."
});
