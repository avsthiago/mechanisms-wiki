M507.tr(215, {
  title: "Arrêt de montre, quatrième type",
  lede: "Un arrêt qui permet de remonter un ressort de montre seulement d’un certain nombre de tours, puis qui bloque la clé. Une cheville sur un plateau rond fait avancer une roue étoilée ondulée d’un cran par tour. Un côté de l’étoile n’est pas découpé, et c’est ce côté qui arrête la clé.",
  alt: "À gauche, un plateau rond avec un disque plus petit sur sa face. Le disque a une profonde morsure ronde découpée sur son côté droit, et une cheville rouge se dresse au milieu de la morsure. À droite, une roue étoilée avec six fentes étroites et un bord ondulé. La cheville est dans la fente la plus proche du disque.",
  parts: {
    drive: { name: "Plateau à cheville", note: "Un plateau rond tourné par la clé. Il porte un disque avec une profonde morsure découpée, et une cheville au milieu de la morsure. Regarde la cheville rouge faire avancer l’étoile une fois par tour." },
    driven: { name: "Roue étoilée", note: "Elle a des fentes étroites tout autour, avec un creux peu profond entre la plupart d’entre elles. Un côté n’a pas de creux et reste tout à fait rond. La bande sombre montre ce côté, qui est l’arrêt." },
    crank: { name: "Clé de remontage", note: "La clé qui remonte la montre. Elle s’adapte sur le bout carré de l’arbre et fait tourner le plateau à cheville." }
  },
  readouts: { wound: "Remontage", state: "Clé" },
  how: [
    "Tourne la clé et le plateau tourne avec elle. Une fois par tour, la cheville se glisse dans une fente de l’étoile. Elle fait tourner l’étoile d’un cran, puis ressort. La morsure dans le disque laisse de la place aux pointes de l’étoile pour passer.",
    "Le reste du temps, le bord rond du disque se tient dans un creux peu profond de l’étoile et la maintient immobile. Un côté de l’étoile n’a pas de creux. Quand ce côté arrive, il bute contre le bord du disque juste après la morsure. Alors la clé ne peut plus tourner.",
    "Laisse tourner et regarde le nombre de tours monter jusqu’à ce que la clé s’arrête. Puis elle repart en arrière pendant que le ressort se détend, et le même côté non découpé l’arrête de l’autre côté. Compte les tours entre les deux arrêts."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne dit pas comment cet arrêt fonctionne. Ici, il est interprété comme une cheville qui fait avancer une roue étoilée, le côté non découpé étant dessiné comme l’un des côtés bombés de l’étoile. La clé, la plaque qui porte les arbres, les dimensions et la profondeur des creux ont été inventées. La morsure et les fentes ont été calculées pour que la cheville fasse avancer l’étoile d’exactement un cran sans rien frotter. Le ressort lui-même est omis, donc le modèle repart simplement en arrière pour montrer la détente.",
  values: { " turns": " tours", "Stopped": "Arrêtée", "Winding": "Remontage", "Unwinding": "Détente" },
  text: "Autres variantes de l’arrêt, dont le fonctionnement se comprendra aisément par comparaison avec le n° 212."
});
