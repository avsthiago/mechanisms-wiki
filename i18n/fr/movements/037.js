M507.tr(37, {
  title: "Pignon conique et chevilles en spirale",
  lede: "Un cône denté tourne à vitesse constante. Il entraîne un second cône qui accélère au fil de chaque tour, puis retombe lentement. L’astuce est une rangée de chevilles qui monte en spirale autour du second cône.",
  alt: "Deux cônes côte à côte sur des arbres debout. Le cône de gauche est large en haut et a de longues dents sur toute sa face inclinée. Le cône de droite est large en bas et porte une rangée de chevilles qui monte en spirale autour de lui. Les chevilles s’insèrent entre les dents à l’endroit où les deux pentes se rencontrent.",
  parts: {
    drive: { name: "Cône denté", note: "Un cône avec des dents sur toute la longueur de sa pente. Il tourne à vitesse constante et entraîne." },
    driven: { name: "Roue à chevilles", note: "Un cône à l’envers, entraîné par ses chevilles. Il est lent quand on pousse une cheville basse et rapide quand on en pousse une haute." },
    studs: { name: "Chevilles", note: "De courtes chevilles posées en spirale qui monte autour de la roue à chevilles. Regarde la rouge. C’est celle que les dents poussent maintenant." }
  },
  controls: { spiral: { label: "Spirale des chevilles", options: { steep: "Montée raide", gentle: "Montée douce" } } },
  readouts: { in: "Motrice", out: "Entraînée" },
  how: [
    "Le cône de gauche tourne régulièrement. Une de ses dents attrape une cheville du cône de droite et la pousse. Puis la dent suivante attrape la cheville suivante. La cheville poussée est en rouge. Les deux cônes tournent en sens contraires, donc la vitesse de la roue entraînée a un signe moins.",
    "Les chevilles montent en spirale autour du cône de droite. En bas, le cône denté est mince et la roue à chevilles est large, donc la roue à chevilles tourne lentement. Plus haut, le cône denté est large et la roue à chevilles est mince, donc la même poussée la fait tourner bien plus vite. Chaque cheville est plus haute que la précédente, donc la roue à chevilles accélère par paliers.",
    "Après la cheville du haut, la cheville du bas revient et la vitesse retombe d’un coup. Essaie Montée raide, puis Montée douce. Regarde la vitesse de la roue entraînée et vois quelle spirale la change le plus."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne dit pas quel cône entraîne, jusqu’où monte la spirale ni ce qui se passe quand elle finit. Ici le cône denté entraîne et la spirale fait un tour complet, donc la roue à chevilles passe de sa vitesse la plus rapide à la plus lente avec un choc à chaque tour. La vitesse change par petits paliers, un pour chaque cheville. Le support, les tailles, le nombre de dents et de chevilles et la spirale douce ont été inventés.",
  values: {},
  text: "Mouvement de rotation uniforme transformé en mouvement variable. La roue conique ou pignon de gauche a des dents taillées sur toute la largeur de sa face. Ses dents travaillent avec une série de chevilles disposées en spirale sur une roue conique."
});
