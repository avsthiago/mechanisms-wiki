M507.tr(212, {
  title: "Arrêt de Genève",
  lede: "Un arrêt qui permet de remonter un ressort de montre seulement d’un certain nombre de tours, puis qui bloque la clé. Une roue à un doigt fait avancer une roue étoilée d’un cran par tour. Un côté de l’étoile n’est pas découpé, et c’est ce côté qui l’arrête.",
  alt: "Un grand disque rond en bas avec un court doigt rouge sur son bord, et une roue étoilée au-dessus avec cinq fentes. Entre deux fentes, en haut à droite, l’étoile garde un bord rond plein au lieu d’un creux. Une clé de remontage est posée sur la face du disque.",
  parts: {
    drive: { name: "Roue à doigt", note: "Un disque rond avec un doigt sur son bord, tourné par la clé. Regarde le doigt rouge faire avancer la roue étoilée une fois par tour." },
    driven: { name: "Roue étoilée", note: "Elle a une fente pour chaque cran, avec un creux entre la plupart d’entre elles. Un côté n’a pas de creux et reste rond. La bande sombre montre ce côté non découpé, qui est l’arrêt." },
    crank: { name: "Clé de remontage", note: "La clé qui remonte la montre. Elle fait tourner la roue à doigt avec l’arbre du ressort." }
  },
  readouts: { wound: "Remontage", state: "Clé" },
  how: [
    "Tourne la clé et le disque rond tourne avec elle. Une fois par tour, son doigt se glisse dans une fente de la roue étoilée. Il pousse l’étoile d’un cran, puis ressort. Entre-temps, le bord rond du disque se tient dans un creux de l’étoile et la maintient immobile.",
    "Un côté de l’étoile n’a pas de creux. Il garde un bord rond plein. Quand ce côté doit passer devant le disque, il bute contre le bord du disque et ne peut pas continuer. La clé s’arrête donc après quelques tours, et le ressort ne peut pas être trop tendu.",
    "Laisse tourner et regarde le nombre de tours monter jusqu’à ce que la clé s’arrête. Puis elle tourne dans l’autre sens, pendant que le ressort se détend, jusqu’à ce que le côté non découpé l’arrête de nouveau de l’autre côté. Compte les tours entre les deux arrêts."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La clé, la plaque qui porte les arbres et les dimensions ont été inventées. Les creux, les fentes et les dégagements à côté du doigt ont été calculés pour que le doigt fasse avancer l’étoile d’exactement un cran sans rien frotter. Le modèle s’arrête à l’endroit exact où le côté non découpé touche le disque pour la première fois. Le ressort lui-même est omis, donc le modèle repart simplement en arrière pour montrer la détente.",
  values: { " turns": " tours", "Stopped": "Arrêtée", "Winding": "Remontage", "Unwinding": "Détente" },
  text: "Ce qu’on appelle l’« arrêt de Genève », utilisé dans les montres suisses pour limiter le nombre de révolutions lors du remontage ; la partie convexe courbe, a, b, de la roue B sert d’arrêt."
});
