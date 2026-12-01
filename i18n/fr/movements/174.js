M507.tr(174, {
  title: "Serre-joint d’établi",
  lede: "Deux mâchoires courbes tournent sur des vis fixées à un établi. Quand on pousse une planche entre elles, les mâchoires tournent et se ferment sur ses côtés. Plus on pousse fort la planche, plus elle est serrée.",
  alt: "Une plaque plate avec deux mâchoires courbes, l’une au-dessus de l’autre, chacune tournant sur une vis. Leurs bouts de gauche se croisent comme les pointes d’une pince. Chaque mâchoire a un lobe rond à droite. Une longue planche arrive de la droite, entre les lobes, et s’arrête là où les mâchoires la pincent.",
  parts: {
    board: { name: "Planche", note: "La planche est poussée de la droite. C’est la seule chose que tu déplaces. Elle fait tourner les mâchoires en entrant." },
    jaw: { name: "Mâchoires", note: "Deux bras courbes, chacun tournant sur sa propre vis. Le lobe rond à droite est écarté par la planche. Le bout de gauche se ferme alors sur la planche." },
    screw: { name: "Vis", note: "Elles tiennent chaque mâchoire à la plaque et la laissent tourner. Elles ne bougent pas." },
    mark: { name: "Bande rouge", note: "Une bande sur la planche. Regarde-la pour voir jusqu’où la planche est entrée." }
  },
  controls: { t: { label: "Épaisseur de la planche", presets: { 50: "Fine", 70: "Moyenne", 80: "Épaisse" } } },
  readouts: { x: "Planche entrée", a: "Angle des mâchoires" },
  how: [
    "Pousse la planche de la droite. Son bout rencontre le lobe rond de chaque mâchoire et écarte les lobes. Chaque mâchoire tourne sur sa vis, donc son bout de gauche se rabat vers la planche.",
    "Les mâchoires ne tournent que tant que le bout de la planche passe sur les lobes. Ensuite la planche glisse dessous. Bientôt la planche arrive aux bouts courbes de gauche des mâchoires et ne peut plus avancer. Elle est maintenant tenue, et pousser plus fort la tient plus serrée. Retire la planche et les mâchoires se rouvrent.",
    "Essaie Fine, puis Épaisse. Regarde l’angle des mâchoires et jusqu’où la planche entre avant d’être tenue."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre les deux mâchoires, les deux vis et la planche. La forme exacte des mâchoires, la plaque du fond, le socle, les butées qui tiennent les mâchoires ouvertes et le choix de l’épaisseur de la planche ont été inventés. Les mâchoires sont l’une devant l’autre là où leurs pointes se croisent, donc elles ne se touchent pas. Une vraie pince aurait besoin d’un léger ressort pour rouvrir les mâchoires, et les frottements sont laissés de côté.",
  values: {},
  text: "Serre-joint de menuisier pour établi. En poussant le serre-joint entre les mâchoires, on les fait tourner sur les vis et serrer les côtés"
});
