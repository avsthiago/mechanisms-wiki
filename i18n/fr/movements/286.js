M507.tr(286, {
  title: "Came de levée et levier de soulèvement",
  lede: "Un arbre oscille d’avant en arrière. Un bras courbe qu’il porte, appelé came de levée, pousse vers le haut un levier plat fixé à une tige verticale. La tige soulève une soupape de machine à vapeur, puis la laisse retomber quand la came revient.",
  alt: "Un bras courbe sur un arbre rond s’avance vers la gauche sous un long levier plat. Le levier est fixé à une tige verticale à droite, avec une petite soupape à son bout inférieur.",
  parts: {
    toe: { name: "Came de levée et arbre oscillant", note: "Un bras courbe sur un arbre qui oscille d’avant en arrière. C’est lui qui entraîne. Sa pointe pousse le levier vers le haut." },
    lifter: { name: "Levier de soulèvement", note: "Un long bras à dessous plat, fixé à la tige. La came de levée le pousse." },
    rod: { name: "Tige de levage", note: "Une tige verticale tenue par un guide, donc elle ne peut que monter et descendre." },
    valve: { name: "Soupape", note: "Un disque au bout inférieur de la tige. Elle ferme l’ouverture en dessous. Regarde-la se dégager." }
  },
  controls: { a: { label: "Amplitude de l’arbre oscillant", unit: " degrés", presets: { "8": "Petite", "13": "Moyenne", "18": "Grande" } } },
  speed: { label: "Vitesse d’oscillation", unit: " oscillations/min" },
  readouts: { a: "Arbre oscillant", l: "Soupape levée", s: "Glissement de la came" },
  how: [
    "L’arbre tourne un peu, et la came courbe tourne avec lui. La pointe de la came monte et pousse sur le dessous plat du levier. Le levier, la tige et la soupape montent ensemble.",
    "La pointe de la came suit une courbe, mais le levier ne peut monter qu’en ligne droite. Donc la pointe glisse aussi de côté sur le levier pendant qu’elle le soulève, sur une courte distance. Le guide garde la tige verticale. Quand l’arbre revient, le poids de la soupape ramène le levier sur la came.",
    "Essaie une petite oscillation de l’arbre, puis une grande. Regarde la soupape se décoller de son siège. Compare la hauteur atteinte et la distance de glissement de la came."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que la came de levée, le levier et la tige. La soupape et son siège, le guide, le palier, le socle et toutes les dimensions sont inventés. On suppose que le poids de la soupape garde le levier appuyé sur la came.",
  values: {},
  text: "Came de levée et levier de soulèvement pour manœuvrer les soupapes à champignon des machines à vapeur. La came courbe sur l’arbre oscillant agit sur le levier fixé à la tige de levage pour soulever la soupape."
});
