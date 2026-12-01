M507.tr(190, {
  title: "Serre-joint à vis",
  lede: "Tourner une poignée fait monter une vis. La vis soulève un bout d’un support, si bien que l’autre bout descend et appuie sur un bloc de bois. Un petit tour de poignée tient le bois avec une grande force.",
  alt: "Un établi en bois avec un support orange courbe sur un montant. À droite, une vis verticale à manivelle pousse vers le haut sous la queue du support. Le bout gauche du support appuie vers le bas sur un bloc de bois posé sur l’établi.",
  parts: {
    drive: { name: "Vis et poignée", note: "La poignée fait tourner la vis. Le filet fonctionne comme une rampe, donc chaque tour fait monter la vis un peu." },
    driven: { name: "Support", note: "Un bras courbe qui bascule sur une cheville du montant, comme une bascule. La vis soulève son bout droit et son bout gauche descend." },
    out: { name: "Bloc de bois", note: "Le bois qu’on tient. Quand le support le touche, la vis ne peut plus monter." },
    mark: { name: "Bouton de poignée", note: "La poignée de la manivelle. Regarde-la tourner pour voir combien de tours fait la vis." }
  },
  controls: { t: { label: "Bloc de bois", unit: "mm", presets: { "14": "Mince", "20": "Moyen", "28": "Épais" } } },
  readouts: { up: "Vis montée", tilt: "Support", turns: "Tours" },
  how: [
    "Regarde la poignée tourner. La vis monte un peu à chaque tour, car son filet fonctionne comme une rampe qui s’enroule encore et encore. Elle pousse vers le haut sous le bout droit du support.",
    "Le support bascule sur une cheville du montant, comme une bascule. Quand le bout droit monte, le bout gauche descend et son pied rond appuie sur le bloc. Dès que le pied touche le bois, la vis ne peut plus monter et la poignée s’arrête. Tourner en sens inverse fait descendre la vis, et le support se relève.",
    "Essaie Mince, puis Épais. Un bloc mince demande beaucoup plus de tours avant d’être tenu, et le support bascule bien plus loin."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre l’établi, le montant, le support, la vis avec sa manivelle et le bloc. Le filet, la bague sous le support, l’écrou dans l’établi, le pied rond au bout gauche, les fenêtres du support, les têtes de chevilles et le choix de l’épaisseur du bloc sont inventés. Le modèle commence serré, comme sur le dessin, puis se desserre et se resserre. Le support repose sur la bague par son propre poids.",
  text: "Un serre-joint à vis. En tournant la poignée, la vis pousse vers le haut contre le support qui, agissant comme un levier, maintient vers le bas la pièce de bois ou autre matériau placée dessous, de l’autre côté de son point d’appui."
});
