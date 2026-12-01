M507.tr(269, {
  title: "Crémaillères incomplètes qui font tourner un engrenage",
  lede: "Un cadre glisse régulièrement dans un sens, puis revient. Il a de courtes barres dentées le long de ses bords du haut et du bas, avec des parties lisses entre elles. Un engrenage à l’intérieur du cadre tourne dans un sens quand une barre du haut le pousse, et dans l’autre sens quand une barre du bas le pousse.",
  alt: "Un long cadre rectangulaire avec une fenêtre, ouvert à droite sur une poignée qui se termine par une plaque plate. De courtes barres dentées sont espacées le long des bords du haut et du bas de la fenêtre. Un engrenage rond à quatre rayons se trouve à l’intérieur et engrène avec une barre.",
  parts: {
    frame: { name: "Cadre et barres", note: "Un cadre qui glisse à gauche et à droite à allure régulière. Il a de courtes barres à dents d’engrenage, appelées crémaillères. Les dents ne couvrent qu’une partie de chaque barre." },
    gear: { name: "Engrenage", note: "Un engrenage avec des dents tout autour. Il reste en place et tourne. Regarde la bande rouge pour voir dans quel sens il va." },
    handle: { name: "Poignée", note: "La barre et la plaque à droite. Ce qui pousse ici déplace le cadre." }
  },
  readouts: { x: "Cadre", a: "Engrenage" },
  speed: { label: "Courses du cadre", unit: " par minute" },
  how: [
    "Le cadre glisse à allure régulière. Une barre dentée du bord du haut rencontre l’engrenage et pousse son haut d’un côté, donc l’engrenage tourne dans un sens. Quand cette barre se termine, l’engrenage s’arrête.",
    "Ensuite, une barre dentée du bord du bas arrive à l’engrenage. Elle pousse le bas de l’engrenage dans le même sens que le cadre, donc l’engrenage tourne maintenant dans l’autre sens. Le cadre ne change jamais d’allure. Seule la barre qui touche l’engrenage change.",
    "Regarde la bande rouge. Elle tourne, s’arrête, puis tourne en arrière, encore et encore. Les barres sont assez éloignées pour que le haut et le bas ne touchent jamais l’engrenage ensemble. Cela le bloquerait."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. L’engrenage, les barres dentées et le cadre sont comme sur le dessin. Les barres sont plus espacées que sur le dessin, pour que le haut et le bas ne touchent jamais l’engrenage ensemble. La plaque derrière, l’étagère sous le cadre, la longueur de la poignée, la taille des dents et la longueur de la course ont été inventées.",
  values: {},
  text: "Le mouvement rectiligne continu du cadre muni de crémaillères mutilées donne un mouvement de rotation alternatif à l’engrenage droit."
});
