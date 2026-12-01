M507.tr(224, {
  title: "Poulie extensible",
  lede: "Une poulie de courroie qu’on peut agrandir ou rétrécir sans l’enlever de son arbre. Sa jante est coupée en six morceaux sur des bras coulissants. En tournant une petite roue, on pousse les six morceaux vers l’extérieur ensemble, ou on les tire vers l’intérieur.",
  alt: "Une jante de poulie coupée en six morceaux courbes, chacun sur un bras droit qui coulisse dans un guide. Au milieu, une roue avec six fentes courbes tient un goujon de chaque bras. Une petite roue en haut s’engrène avec la roue.",
  parts: {
    frame: { name: "Corps de poulie", note: "Fixé à l’arbre, il tourne avec lui. Ses six rayons portent les guides où coulissent les bras, et la cheville de la petite roue." },
    wheel: { name: "Roue à fentes", note: "Une roue qui tourne librement sur l’arbre. Ses six fentes courbes tiennent les goujons des bras." },
    pinion: { name: "Petite roue", note: "Tourne-la avec une clé sur son bout carré. Regarde-la faire tourner la roue à fentes." },
    rim: { name: "Morceaux de jante", note: "Six morceaux courbes qui forment ensemble la jante sur laquelle roule la courroie. Ils sortent et rentrent avec les bras." },
    arms: { name: "Bras", note: "Chaque bras coulisse tout droit vers l’extérieur et l’intérieur dans son guide. Un goujon sombre à son bout intérieur se trouve dans l’une des fentes." }
  },
  controls: { turn: { label: "Tourne la petite roue", presets: { 0: "Plus petite", 135: "Moyenne", 270: "Plus grande" } } },
  readouts: { pin: "Petite roue", size: "Taille" },
  how: [
    "Tourne la petite roue et elle fait tourner la grande roue à fentes dans l’autre sens. Les bras ne peuvent pas tourner avec la roue, car chacun est tenu dans un guide droit. Ils ne peuvent que coulisser vers l’extérieur et l’intérieur.",
    "Chaque fente s’écarte vers l’extérieur en tournant. Quand la roue tourne, la fente glisse devant le goujon et le pousse plus loin, ou le laisse rentrer. Les six fentes sont identiques, donc les six bras bougent ensemble et la jante reste ronde.",
    "Une poulie plus grande fait aller la courroie plus vite à la même vitesse de rotation. Essaie Plus petite, puis Plus grande, et regarde les espaces dans la jante s’ouvrir."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. L’arbre, son palier, les rayons derrière les bras, les dimensions et le nombre de dents ont été inventés. Brown ne dit pas comment la petite roue est tournée ; ici, elle a un bout carré pour une clé. La poulie est montrée en train de tourner pour qu’on voie que tout l’ensemble tourne ensemble.",
  values: {},
  text: "Ceci représente une poulie extensible. En tournant le pignon d vers la droite ou vers la gauche, un mouvement semblable est communiqué à la roue c qui, au moyen de fentes courbes taillées en elle, repousse vers l’extérieur ou vers l’intérieur les goujons fixés aux bras de la poulie, augmentant ou diminuant ainsi la taille de la poulie."
});
