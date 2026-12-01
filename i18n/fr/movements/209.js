M507.tr(209, {
  title: "Contact de roulement avec dents de guidage",
  lede: "Deux roues ovales s’entraînent en roulant, bord contre bord, sans dents sur la moitié de leur jante. Le roulement seul échouerait en un point de chaque tour, donc quelques dents font passer le mouvement par là. La seconde roue accélère et ralentit en tournant.",
  alt: "Deux engrenages ovales côte à côte sur des arbres près d’un bout de chacun. Celui de gauche est couché à l’horizontale et celui de droite pend sous son arbre. Chacun a des dents sur environ la moitié de son bord et une jante lisse sur le reste. Une languette courbe sur l’engrenage de gauche plonge dans une fourche de l’engrenage de droite là où ils se rencontrent.",
  parts: {
    drive: { name: "Engrenage menant", note: "Un engrenage ovale qui tourne à vitesse constante sur un arbre près d’un bout. Sa moitié lisse pousse l’autre engrenage en roulant contre lui." },
    driven: { name: "Engrenage mené", note: "Un engrenage ovale de même forme. Il tourne vite quand il touche près de son arbre et lentement quand il touche loin. Regarde sa bande rouge." },
    catch: { name: "Fourche et languette", note: "Une fourche sur l’engrenage mené et une languette courbe sur l’engrenage menant. La languette plonge dans la fourche juste quand les premières dents se rencontrent, donc elles se rencontrent au bon endroit." }
  },
  readouts: { out: "Mené", how: "Contact" },
  how: [
    "L’engrenage de gauche tourne régulièrement. Le long des moitiés lisses, les deux jantes roulent simplement l’une sur l’autre sans glisser. Le long des autres moitiés, les dents prennent le relais. Regarde l’indication Contact passer des jantes aux dents.",
    "Chaque engrenage tourne sur un point près d’un bout, donc la distance de l’arbre à la jante change sans cesse. Là où l’un des engrenages est long, l’autre est court de la même quantité, donc ils se touchent toujours. Une jante lisse ne peut pousser que tant que le point de contact s’éloigne le long d’elle. Quand le long bout de l’engrenage de gauche rencontre le court bout de celui de droite, la poussée s’éteint. Sans dents, l’engrenage de droite s’arrêterait là.",
    "La languette et la fourche font que les premières dents se rencontrent dent contre creux, et non dent contre dent. Ralentis bien la vitesse et regarde l’indication Mené. Il est le plus rapide quand les engrenages se touchent près de l’arbre de l’engrenage de droite."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Chaque engrenage est une vraie ellipse qui tourne sur un point près d’un bout, appelé foyer. C’est la forme qui permet à deux ovales égaux de rouler l’un sur l’autre sur des arbres fixes. La plaque et la base qui tiennent les arbres, les tailles, le nombre de dents et les formes de la languette et de la fourche sont inventés. La fente de la fourche a été taillée selon la trajectoire exacte de la languette, donc les deux ne frottent jamais.",
  values: { "Rims": "Jantes", "Teeth": "Dents" },
  text: "Représente une manière d’obtenir un mouvement par contact de roulement. Les dents servent à rendre le mouvement continu, sans quoi il cesserait au point de contact montré sur la figure. L’arrêt à fourche sert à guider les dents dans un contact correct."
});
