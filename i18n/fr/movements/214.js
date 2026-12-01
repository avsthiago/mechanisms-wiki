M507.tr(214, {
  title: "Arrêt de montre, troisième type",
  lede: "Un arrêt qui permet de remonter un ressort de montre seulement d’un certain nombre de tours, puis qui bloque la clé. Deux roues de tailles différentes portent chacune un doigt. Comme elles tournent à des vitesses différentes, les doigts se manquent pendant quelques tours, puis se rencontrent et s’arrêtent.",
  alt: "Deux roues dentées côte à côte, dents engrenées, celle de gauche un peu plus grande. Chacune a un doigt pointu fixé à l’avant de son arbre. Le doigt de gauche est rouge et pointe tout droit vers le haut. Celui de droite pointe vers le haut et vers la droite.",
  parts: {
    drive: { name: "Roue de la clé", note: "La plus grande roue, sur l’arbre du ressort, tournée par la clé. Regarde son doigt rouge." },
    driven: { name: "Roue d’arrêt", note: "La plus petite roue, tournée par la grande. Elle a moins de dents, donc elle tourne un peu plus vite. Son doigt sombre prend peu à peu de l’avance sur le rouge." },
    crank: { name: "Clé de remontage", note: "La clé qui remonte la montre. Elle s’adapte sur le bout carré de l’arbre." }
  },
  readouts: { wound: "Remontage", state: "Clé" },
  how: [
    "Tourne la clé et les deux roues tournent, en sens contraires. La petite roue a moins de dents, donc elle tourne un peu plus vite. Chaque doigt traverse l’espace entre les deux arbres une fois par tour.",
    "Au début, les doigts traversent cet espace à des moments différents, donc ils se manquent. Mais à chaque tour, la petite roue prend un peu plus d’avance. Après quelques tours, les deux doigts arrivent ensemble dans l’espace et se heurtent. Alors aucune roue ne peut tourner, et la clé s’arrête.",
    "Laisse tourner et regarde le nombre de tours monter jusqu’à ce que les doigts se rencontrent. Puis elle repart en arrière pendant que le ressort se détend, jusqu’à ce que les doigts se rencontrent de nouveau de l’autre côté. Regarde de combien les doigts se rapprochent à chaque tour avant de se heurter."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La clé, la plaque qui porte les arbres, les dimensions et la forme des doigts ont été inventées. Les nombres de dents ont été choisis pour que les doigts se rencontrent une fois tous les quelques tours, donc les deux roues diffèrent un peu plus en taille que dans le dessin de Brown. Le modèle s’arrête à l’endroit exact où les deux doigts se touchent pour la première fois. Le ressort est omis, donc le modèle repart simplement en arrière pour montrer la détente.",
  values: { " turns": " tours", "Stopped": "Arrêtée", "Winding": "Remontage", "Unwinding": "Détente" },
  text: "Autres variantes de l’arrêt, dont le fonctionnement se comprendra aisément par comparaison avec le n° 212."
});
