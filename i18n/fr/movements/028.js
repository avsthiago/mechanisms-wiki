M507.tr(28, {
  title: "Roues à friction",
  lede: "Un disque plat tourne sur un arbre vertical. Une petite roue repose sur sa face et est entraînée par frottement. Fais glisser la petite roue plus près du bord et elle tourne plus vite, sans arrêter la machine.",
  alt: "Un large disque plat sur un arbre vertical, garni de caoutchouc foncé. Au-dessus, un arbre horizontal entre deux montants porte une petite roue qui repose sur la face du disque et peut glisser le long de l’arbre.",
  parts: {
    disc: { name: "Disque", note: "Une large roue plate sur un arbre vertical. C’est lui qui entraîne. Son dessus est garni de caoutchouc pour mieux adhérer." },
    wheel: { name: "Petite roue", note: "Elle repose sur le disque et est entraînée par frottement. Elle peut glisser le long de son arbre. Regarde la marque rouge pour voir sa vitesse." },
    shaft: { name: "Arbre mené", note: "L’arbre horizontal que la petite roue entraîne. Une longue languette fine, appelée clavette, entre dans une rainure de la roue. La roue peut glisser mais ne peut pas tourner seule." }
  },
  controls: { d: { label: "Place de la petite roue", unit: "% vers le bord", presets: { "15": "Près du centre", "45": "Au milieu", "85": "Près du bord", "-45": "De l’autre côté" } } },
  readouts: { disc: "Disque", wheel: "Petite roue" },
  how: [
    "Le disque tourne et la petite roue tourne avec lui, parce que les deux frottent l’un sur l’autre. Rien d’autre ne les relie. Le caoutchouc sur la face du disque l’aide à adhérer.",
    "Un point près du bord du disque parcourt un long chemin à chaque tour. Un point près du centre bouge à peine. Le bord de la petite roue doit suivre la partie du disque sur laquelle elle repose. Près du bord, elle tourne donc vite, et près du centre, elle tourne à peine.",
    "Essaie de déplacer la petite roue du centre vers le bord pendant que ça tourne. Puis fais-la glisser au-delà du centre, de l’autre côté, et regarde-la tourner dans l’autre sens."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que le disque, son arbre et la petite roue. Les montants, la crapaudine, la base et la clavette sur l’arbre sont inventés, ainsi que toutes les tailles. Une vraie transmission par friction glisse un peu, donc la petite roue tourne un peu plus lentement que ce qui est montré.",
  text: "On les appelle parfois « roues à brosse ». Les vitesses relatives peuvent être changées en modifiant la distance de la roue du haut au centre de celle du bas. L’une entraîne l’autre par friction ou adhérence, et celle-ci peut être augmentée en garnissant la roue du bas de caoutchouc."
});
