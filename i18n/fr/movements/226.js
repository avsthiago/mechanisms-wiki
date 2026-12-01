M507.tr(226, {
  title: "Accélération avec des engrenages coniques égaux",
  lede: "Six engrenages coniques, tous de la même taille, font tourner une roue plus vite que l’arbre qui l’entraîne. Un bâti porte une roue autour de l’arbre mené, et cette roue tourne sur sa propre cheville pendant ce temps. Les deux mouvements s’additionnent.",
  alt: "Un arbre horizontal avec un arbre vertical au-dessus. L’engrenage conique de l’arbre vertical entraîne deux engrenages coniques sur le long arbre. À gauche, un bâti rectangulaire sur le long arbre porte un engrenage conique sur une cheville, qui s’engrène avec un engrenage conique de chaque côté.",
  parts: {
    top: { name: "Arbre moteur", note: "L’arbre vertical avec un volant à main. Son engrenage entraîne deux engrenages en dessous, un de chaque côté, qui tournent donc en sens contraires." },
    main: { name: "Arbre mené", note: "Le long arbre horizontal, entraîné par l’arbre vertical. L’engrenage de droite sous l’arbre moteur lui est fixé, donc il tourne aussi vite que l’arbre moteur." },
    hollow: { name: "Arbre creux", note: "Un tube qui tourne librement autour de l’arbre mené, en sens contraire. Il a un engrenage à chaque bout." },
    frame: { name: "Bâti", note: "Fixé à l’arbre mené par la cheville sur laquelle tourne l’engrenage du milieu. Il porte l’engrenage du milieu autour de l’arbre." },
    middle: { name: "Engrenage du milieu", note: "Il tourne sur une cheville dans le bâti. Il est emporté par le bâti et, en même temps, tourné par l’engrenage de l’arbre creux." },
    end: { name: "Engrenage de bout", note: "Il tourne librement sur l’arbre mené et est entraîné par l’engrenage du milieu. Regarde la marque rouge au bout de son tube pour compter ses tours." }
  },
  controls: { hollow: { label: "Arbre creux", options: { in: "En place", out: "Retiré, engrenage du milieu retenu" } } },
  readouts: { top: "Moteur", main: "Mené", end: "Bout" },
  how: [
    "Tourne l’arbre moteur. Son engrenage entraîne deux engrenages sur l’arbre mené, un de chaque côté, qui tournent donc en sens contraires. Celui de droite est fixé à l’arbre mené. Celui de gauche est sur un arbre creux qui tourne librement autour de l’arbre mené.",
    "Le bâti est fixé à l’arbre mené et emporte l’engrenage du milieu avec lui. Cela seul ferait faire un tour à l’engrenage de bout pour chaque tour de l’arbre moteur. Mais l’arbre creux tourne dans l’autre sens, donc son engrenage fait aussi tourner l’engrenage du milieu sur sa cheville. Cette rotation fait tourner l’engrenage de bout deux fois de plus.",
    "L’engrenage de bout fait donc trois tours pour chaque tour de l’arbre moteur. Retire l’arbre creux et retiens l’engrenage du milieu, et l’engrenage de bout ne fait que suivre le bâti. Essaie les deux et compare les indications."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dit que l’engrenage de bout fait deux tours pour chaque tour de l’arbre moteur. En suivant les engrenages un à un, on trouve trois tours : un avec le bâti, et deux grâce à la rotation de l’engrenage du milieu. Il tourne donc deux fois plus vite que le bâti qui le porte, et trois fois plus vite que les arbres. Les paliers, le support, la cheville à travers l’arbre mené, le volant à main et le nombre de dents ont été inventés.",
  values: {},
  text: "Ce mouvement est conçu pour doubler la vitesse au moyen d’engrenages de diamètres et de nombres de dents égaux, résultat que l’on a longtemps cru généralement impossible. Six engrenages coniques sont employés. L’engrenage de l’arbre B engrène avec deux autres, l’un sur l’arbre F, et l’autre sur le même arbre creux que C, qui tourne librement sur F. L’engrenage D est porté par le bâti A qui, étant fixé sur l’arbre F, est mis en rotation et emporte donc D avec lui. E est libre sur l’arbre F et engrène avec D. Supposons maintenant que les deux engrenages de l’arbre creux C soient retirés et que D soit empêché de tourner sur son axe : une révolution donnée à l’engrenage de B ferait aussi faire une révolution au bâti A, et comme ce bâti emporte avec lui l’engrenage D engrenant avec E, une révolution serait communiquée à E ; mais si les engrenages de l’arbre creux C étaient remis en place, D recevrait aussi une révolution sur son axe pendant l’unique révolution de B, et produirait ainsi deux révolutions de E."
});
