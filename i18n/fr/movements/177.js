M507.tr(177, {
  title: "Désaccouplement de machines, seconde forme",
  lede: "Une cheville sur un bras de manivelle en fait tourner un second à travers une fente dans un anneau. Tourne l’anneau pour que la fente suive le bras et les deux bras tournent ensemble. Tourne-le en travers du bras et la cheville glisse dans la fente, donc le second bras reste immobile.",
  alt: "Un long bras de manivelle avec un moyeu rond à un bout et un disque à fente à l’autre. La fente est en travers du bras, avec deux lignes de guidage courbes au-dessus et deux en dessous. Une cheville d’un mince bras moteur est dans la fente.",
  parts: {
    drive: { name: "Manivelle motrice", note: "Le bras que la machine fait tourner en permanence. Il porte le bouton de manivelle et n’a pas d’anneau à lui." },
    driven: { name: "Manivelle menée", note: "Le long bras avec l’anneau à son bout. Elle ne tourne que lorsque le bouton de manivelle pousse sur la fente." },
    wrist: { name: "Bouton de manivelle", note: "La cheville du bras moteur. Elle est dans la fente de l’anneau. Regarde-la." },
    ring: { name: "Anneau à fente", note: "Un disque avec une fente droite en travers. On peut le tourner au bout du bras mené. La fente décide si la cheville pousse le bras ou glisse à travers." }
  },
  controls: { ring: { label: "Anneau", options: { coupled: "Accouplé", uncoupled: "Désaccouplé" } } },
  readouts: { d: "Moteur", v: "Mené", r: "Anneau" },
  how: [
    "Le bras moteur tourne tout le temps. Sa cheville est dans la fente de l’anneau, au bout éloigné du bras mené. Quand la fente suit le bras, la cheville s’appuie sur le côté de la fente et pousse le bras en rond. Les deux bras tournent ensemble.",
    "Tourne maintenant l’anneau d’un quart de tour. La fente est en travers du bras, dans le sens où la cheville avance. La cheville court le long de la fente et sort par l’autre bout. Le bras mené ne bouge pas, donc la machine est désaccouplée.",
    "Essaie Accouplé et regarde le bras mené prendre la cheville et tourner. Essaie ensuite Désaccouplé et regarde-le s’arrêter. L’anneau ne peut tourner que lorsque la cheville est dedans, donc il attend que la cheville revienne."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre pas le bras moteur ; un bras simple a été ajouté. L’arbre, le palier, le support, le disque sous l’anneau et toutes les dimensions ont été inventés. Brown ne dit pas comment l’anneau est tenu, donc il est simplement posé sur le disque. Les doubles lignes de guidage sur l’anneau sont peintes. L’anneau ne peut tourner que lorsque la cheville est dedans.",
  values: { "Turning": "Il tourne", "Waiting": "Il attend", "Coupled": "Accouplé", "Uncoupled": "Désaccouplé" },
  text: "Dispositif pour désaccoupler les machines. Le bouton fixé sur un bras de la manivelle (non montrée) communiquera le mouvement au bras de la manivelle qui est représentée, quand l’anneau de celle-ci a sa fente dans la position montrée au n° 176. Mais quand l’anneau est tourné pour amener la fente dans la position montrée au n° 177, le bouton passe à travers la fente sans faire tourner la manivelle à laquelle ledit anneau est attaché."
});
