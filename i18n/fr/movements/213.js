M507.tr(213, {
  title: "Arrêt de montre, deuxième type",
  lede: "Un arrêt qui permet de remonter un ressort de montre seulement d’un certain nombre de tours, puis qui bloque la clé. Une cheville sur la roue de remontage fait avancer une roue d’arrêt d’une dent par tour. La roue d’arrêt n’a que quelques dents, et son bord lisse est ce qui arrête la cheville.",
  alt: "Un anneau en haut avec une fine coupure du bord supérieur jusqu’au milieu, et une courte rangée de dents carrées le long de son bord inférieur. En dessous, une roue avec des dents en dents de scie tout autour et un bout carré sur son arbre. Une petite cheville rouge sur la roue du bas se trouve dans un creux entre deux dents de l’anneau.",
  parts: {
    drive: { name: "Roue à rochet", note: "La roue sur l’arbre du ressort, tournée par la clé. Ses dents en dents de scie servent au cliquet qui retient le ressort, et qui n’est pas montré. Regarde la cheville rouge sur sa face." },
    driven: { name: "Roue d’arrêt", note: "Un anneau avec une courte rangée de dents sur une partie de son bord. Le reste du bord est lisse. La coupure vers le milieu lui permet de serrer son goujon rond comme un ressort." },
    crank: { name: "Clé de remontage", note: "La clé qui remonte la montre. Elle s’adapte sur le bout carré de l’arbre." }
  },
  readouts: { wound: "Remontage", state: "Clé" },
  how: [
    "Tourne la clé et la roue du bas tourne avec elle. Une fois par tour, sa cheville plonge dans un creux entre deux dents de l’anneau. Elle pousse l’anneau d’une dent, puis ressort. Le reste du temps, l’anneau reste là où il a été laissé.",
    "L’anneau n’a que quelques creux. Quand le dernier est passé, la cheville rencontre le bord lisse de l’anneau au lieu d’un creux. Elle pousse tout droit vers le centre de l’anneau, ce qui ne peut pas le faire tourner. La clé s’arrête donc.",
    "Laisse tourner et regarde le nombre de tours monter jusqu’à ce que la clé s’arrête. Puis elle tourne dans l’autre sens, pendant que le ressort se détend, et le bord lisse de l’autre côté l’arrête de nouveau. Compte les tours entre les deux arrêts."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dit seulement que c’est un autre type d’arrêt. Ici, le petit cercle qu’il dessine entre les dents est interprété comme une cheville sur la roue du bas. La coupure dans l’anneau est interprétée comme un moyen de le faire serrer son goujon, de sorte que le frottement le tient immobile entre les poussées. La clé, le goujon, la plaque qui porte les arbres et les dimensions ont été inventés. Le cliquet des dents en dents de scie est omis, comme dans le dessin. Le ressort est omis aussi, donc le modèle repart simplement en arrière pour montrer la détente.",
  values: { " turns": " tours", "Stopped": "Arrêtée", "Winding": "Remontage", "Unwinding": "Détente" },
  text: "Un autre type d’arrêt pour le même usage."
});
