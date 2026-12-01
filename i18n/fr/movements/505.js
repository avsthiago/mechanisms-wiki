M507.tr(505, {
  title: "Pignon planétaire et couronne dentée",
  lede: "Un petit engrenage sur un bras tourne entre un engrenage central et une couronne dentée à l’intérieur. Tiens l’un des deux immobile et tourne le bras, et l’autre est entraîné plus vite que le bras.",
  alt: "Une grande couronne avec des dents à l’intérieur. En son centre, un engrenage environ trois fois moins large. Un petit engrenage se trouve entre eux et engrène avec les deux. Un bras droit part du centre, passe sur la cheville du petit engrenage et sort au-delà de la couronne.",
  parts: {
    arm: { name: "Bras", note: "Tourne autour du centre et emporte le petit engrenage sur une cheville. Sa vitesse est réglée par le curseur de vitesse." },
    sun: { name: "Engrenage central", note: "Un engrenage au centre avec des dents à l’extérieur. La bande sombre montre qu’il tourne." },
    planet: { name: "Petit engrenage", note: "Voyage sur le bras entre l’engrenage central et la couronne, en touchant les deux. Il roule sur celui des deux qui est tenu immobile." },
    ring: { name: "Couronne", note: "Un engrenage avec ses dents à l’intérieur. Regarde la marque rouge sur son bord." }
  },
  controls: { hold: { label: "Tenu immobile", options: { ring: "La couronne", sun: "L’engrenage central" } } },
  speed: { label: "Vitesse du bras", unit: " tr/min" },
  readouts: { a: "Bras", s: "Engrenage central", r: "Couronne" },
  how: [
    "La couronne est tenue immobile et le bras tourne. Le petit engrenage roule à l’intérieur de la couronne. En roulant, il tourne sur sa cheville, et ses dents font tourner l’engrenage central.",
    "L’engrenage central reçoit un tour parce que le bras emporte le petit engrenage autour de lui. Il reçoit d’autres tours grâce à la rotation du petit engrenage. La couronne a bien plus de dents que l’engrenage central, donc cette part en plus est grande, et l’engrenage central tourne plusieurs fois pour chaque tour du bras.",
    "Maintenant tiens l’engrenage central et laisse la couronne libre. Le petit engrenage roule sur l’engrenage central et pousse la couronne. La couronne est grande, donc elle ne tourne qu’un peu plus vite que le bras. Essaie La couronne, puis L’engrenage central, et compare les valeurs affichées."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que les deux engrenages, le petit engrenage et le bras. Le disque derrière la couronne qui la tient sur la cheville centrale, la plaque arrière, le socle, les tailles et le nombre de dents sont inventés.",
  values: {},
  text: "Une autre forme simple du train épicycloïdal, dans laquelle le bras, D, porte un pignon, B, qui engrène à la fois avec une roue droite, A, et une roue annulaire, C, toutes deux concentriques avec l’axe du bras. L’une ou l’autre des roues, A, C, peut être immobile, et la révolution du bras et du pignon donnera le mouvement à l’autre roue."
});
