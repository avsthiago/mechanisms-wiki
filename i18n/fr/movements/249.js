M507.tr(249, {
  title: "Rotule pour tuyauterie",
  lede: "Un tuyau se termine par une boule creuse logée dans une cavité ronde. La boule peut osciller dans toutes les directions pendant que l’eau ou l’air continue de passer. Elle permet à un tuyau de se courber sans casser le joint.",
  alt: "Une demi-coupe d’une boule creuse tenue dans une cavité ronde faite de deux moitiés boulonnées ensemble. Un tuyau part du haut de la boule et un autre part du bas de la cavité. Le tuyau du haut oscille d’un côté à l’autre.",
  parts: {
    ball: { name: "Boule et tuyau du haut", note: "Une boule creuse avec un tuyau dessus. Elle oscille dans la cavité. Regarde la bande rouge." },
    socket: { name: "Cavité", note: "Deux moitiés qui enveloppent la boule. Le tuyau du bas en fait partie, donc il ne bouge pas." },
    bolts: { name: "Boulons", note: "Ils serrent les deux moitiés de la cavité autour de la boule." }
  },
  controls: { amp: { label: "Amplitude de l’oscillation", presets: { 5: "Un peu", 12: "Moyenne", 20: "Maximale" } } },
  closed: "Cavité",
  readouts: { a: "Inclinaison", x: "Le bout du tuyau bouge de" },
  how: [
    "L’image est coupée en deux, donc tu vois l’intérieur. La boule se loge dans une cavité de même forme ronde. Les deux se touchent tout autour, donc rien ne peut fuir entre elles. Le tuyau du haut oscille d’un côté à l’autre quand la boule tourne.",
    "Le tuyau sort de la boule par un trou rond dans le haut de la cavité. Le trou est juste assez large pour que le tuyau s’incline. C’est ce qui empêche la boule d’osciller trop loin. Le bas de la boule est ouvert, donc le liquide passe du tuyau du bas directement dans la boule.",
    "Bouge le curseur pour changer l’amplitude de l’oscillation. Au réglage maximal, le tuyau touche presque le bord du trou. Essaie une petite oscillation, puis la plus grande. Choisis Fermé pour voir le joint comme de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre le joint coupé en deux, avec la cavité en deux moitiés boulonnées sur les côtés. Les dimensions, l’épaisseur des parois et le tout petit jeu entre la boule et la cavité ont été inventés. La boule n’oscille que dans le plan de l’image, et la bande rouge a été ajoutée pour montrer le mouvement.",
  values: {},
  text: "Joint à rotule, disposé pour la tuyauterie."
});
