M507.tr(420, {
  title: "Marteau de cloche",
  lede: "Une secousse sur un fil fait claquer un marteau contre une cloche. Un ressort sous le marteau le soulève ensuite. Avec le marteau loin du métal, la cloche peut continuer de sonner.",
  alt: "Un marteau au bout d’un court bras pivote sur une plaque dressée fixée à un socle de bois. Un fil part d’une courte manivelle sous le pivot vers la gauche. Un ressort à lame courbe monte du socle sous le bras du marteau. Une cloche pend à droite d’une poutre.",
  parts: {
    hammer: { name: "Marteau", note: "Il oscille sur une cheville. Sa tête frappe le côté de la cloche près du bord. Regarde la face rouge qui frappe la cloche." },
    spring: { name: "Ressort", note: "Une lame courbe d’acier élastique sous le bras du marteau. Elle pousse le marteau vers le haut et loin de la cloche." },
    wire: { name: "Fil de traction", note: "Attaché à une courte manivelle sous la cheville. Une secousse sèche lance le marteau contre la cloche." },
    bell: { name: "Cloche", note: "Elle pend à une poutre. Elle sonne longtemps si rien ne la touche." }
  },
  controls: { k: { label: "Force du ressort", presets: { "8": "Comme sur le dessin", "20": "Trop raide", "1.5": "Trop faible" } } },
  readouts: { gap: "Écart à la cloche", ring: "Cloche qui sonne" },
  how: [
    "Toutes les quelques secondes, le fil reçoit une secousse sèche. Le marteau vole vers la cloche et la frappe. Puis il rebondit, et le ressort le rattrape et le tient un peu à distance.",
    "Une cloche sonne parce que son métal vibre après le coup. Tout ce qui repose sur elle arrête la vibration, comme une main sur un verre qui sonne. Le marteau est lourd et son poids le tire vers la cloche. Le ressort le tient en l’air, donc la tête ne repose pas contre le métal.",
    "Essaie un ressort faible. Le marteau s’affaisse sur la cloche, et le son s’éteint tout de suite. Essaie un ressort raide. La secousse ne suffit plus pour atteindre la cloche. Le ressort comme sur le dessin laisse le marteau frapper et s’écarter."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne dit pas comment le fil est tiré. Ici, il reçoit une secousse sèche toutes les trois secondes. La poutre qui porte la cloche, la butée au-dessus du marteau, les poids et la force de la secousse ont été inventés. Le son est montré par des ondes qui s’effacent quand la cloche se tait.",
  text: "Disposition d’un marteau pour frapper les cloches. Un ressort sous le marteau le soulève hors de contact avec la cloche après qu’il a frappé, et l’empêche ainsi de gêner la vibration du métal de la cloche."
});
