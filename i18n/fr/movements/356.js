M507.tr(356, {
  title: "Machine de Bohnenberger",
  lede: "Une lourde boule tourne dans trois anneaux, chacun libre de tourner dans le suivant. Quelle que soit la façon dont le support est tourné ou incliné, l’axe de la boule qui tourne continue de pointer dans la même direction. Les navires et les avions utilisent la même idée pour suivre leur cap.",
  alt: "Un grand anneau droit sur un petit support. Dedans, un deuxième anneau tourne sur des pivots en haut et en bas. Dedans encore, un troisième anneau tourne sur des pivots sur ses côtés et porte une lourde boule sur un axe.",
  parts: {
    outer: { name: "Anneau extérieur et support", note: "La pièce que tu tiens. Ici, elle repose sur un plateau qui est lentement tourné et incliné." },
    mid: { name: "Anneau du milieu", note: "Tourne sur deux pivots dans l’anneau extérieur, un en haut et un en bas." },
    inner: { name: "Anneau intérieur", note: "Tourne sur deux pivots dans l’anneau du milieu. Il tient les deux bouts de l’axe de la boule." },
    ball: { name: "Boule", note: "Une lourde boule qui tourne sur son axe. Regarde le bout rouge de l’axe. Tant que la boule tourne, le bout pointe toujours dans la même direction. La boule est dessinée tournant beaucoup plus lentement qu’en vrai." }
  },
  speed: { label: "Vitesse du support", unit: " tr/min" },
  controls: { spin: { label: "Boule", options: { on: "Tourne", off: "Arrêtée" } } },
  readouts: { s: "Support tourné de", a: "Axe tourné de" },
  how: [
    "Regarde le bout rouge de l’axe pendant que le support tourne et s’incline dessous. Le support et l’anneau extérieur tournent. Le bout ne les suit pas. Il continue de pointer vers le même endroit de la pièce.",
    "Les trois anneaux tournent sur des pivots placés en croix les uns par rapport aux autres. Ensemble, ils laissent le support pencher ou tourner dans tous les sens sans tordre la boule. Et une boule qui tourne vite garde sa direction si rien ne la tord. Les anneaux tournent donc autour de la boule, et la boule reste comme elle était.",
    "Essaie Arrêtée. Une boule qui ne tourne pas n’a rien pour la tenir stable. Le petit frottement dans les pivots suffit à l’emporter avec le support. Remets-la ensuite en rotation et vois le bout rester immobile."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le plateau, la façon dont il est tourné et incliné, et toutes les dimensions ont été inventés. Les pivots sont considérés comme parfaitement libres pendant que la boule tourne, donc l’axe ne dérive pas du tout. Un vrai appareil dérive lentement. Avec la boule arrêtée, les anneaux sont simplement emportés avec le support. La boule est dessinée tournant beaucoup plus lentement qu’en vrai.",
  text: "La machine de Bohnenberger illustrant la même tendance des corps en rotation. Elle se compose de trois anneaux, A, A’, A², placés l’un dans l’autre et reliés par des pivots à angle droit les uns des autres. Le plus petit anneau, A², contient les paliers de l’axe d’une lourde boule, B. La boule étant mise en rotation rapide, son axe continuera dans la même direction, quelle que soit la position donnée aux anneaux ; et l’anneau, A², qui la supporte résistera à une pression considérable tendant à le déplacer."
});
