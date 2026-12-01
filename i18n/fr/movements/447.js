M507.tr(447, {
  title: "Bac à traille",
  lede: "Un bateau est attaché par une longue corde à une ancre loin en amont. Avec son gouvernail réglé en biais, c’est la rivière elle-même qui le pousse d’une rive à l’autre. Pas besoin de rames ni de voile.",
  alt: "Vu de dessus : une rivière qui coule de gauche à droite entre deux rives. À gauche, une ancre repose au fond, avec une bouée au-dessus. Une longue corde va de la bouée à l’avant d’un bateau au milieu de la rivière. Un gouvernail dépasse de l’arrière du bateau en biais.",
  parts: {
    anchor: { name: "Ancre et bouée", note: "L’ancre tient bon au fond de la rivière. La bouée garde la corde hors de la vase." },
    rope: { name: "Corde", note: "Elle attache l’avant du bateau à la bouée. Elle empêche le bateau de partir à la dérive, donc il ne peut que tourner en courbe." },
    boat: { name: "Bateau", note: "Son long côté fait face un peu au courant. L’eau qui pousse sur ce côté le fait avancer vers l’autre rive." },
    rudder: { name: "Gouvernail", note: "Il tient le bateau en biais par rapport au courant. À chaque rive, on le met dans l’autre sens. Regarde le bout rouge." }
  },
  controls: { al: { label: "Inclinaison du bateau", presets: { 5: "Trop peu", 20: "Habituelle", 30: "Forte" } } },
  speed: { label: "Vitesse du temps" },
  readouts: { ang: "Angle de la corde", vz: "Traversée", n: "Traversées" },
  how: [
    "La rivière coule de gauche à droite. La corde empêche le bateau de dériver, donc il ne peut que tourner en courbe autour de la bouée. L’avant du bateau pointe vers l’amont, tourné un peu vers la rive opposée.",
    "Le courant frappe le côté incliné du bateau. L’eau le pousse en partie vers l’aval et en partie de côté. La corde retient la part vers l’aval. La part de côté fait traverser le bateau. À la rive, on met le gouvernail dans l’autre sens et le bateau repart en arrière.",
    "Essaie une petite inclinaison : le bateau dérive un peu et s’arrête au milieu de la rivière. Puis essaie 20 degrés et 30, et regarde le bateau traverser plus vite."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. La rivière est dessinée un peu plus large que celle de Brown pour que le bateau incliné y tienne, et le lit de la rivière, la chaîne de l’ancre et les dimensions ont été inventés. Le gouvernail n’est pas calculé à part : le bateau est simplement tenu à l’inclinaison choisie, et fait demi-tour lentement à chaque rive. La poussée de l’eau est calculée d’après le courant et la vitesse du bateau lui-même.",
  text: "Cette façon de faire passer un bateau d’une rive d’une rivière à l’autre est courante sur le Rhin et ailleurs, et elle s’effectue par l’action du courant sur le gouvernail, qui porte le bateau à travers le courant en un arc de cercle dont le centre est l’ancre qui empêche le bateau de descendre au fil de l’eau."
});
