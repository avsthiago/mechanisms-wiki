M507.tr(477, {
  title: "Purgeur de vapeur à membrane",
  lede: "La vapeur dans un tuyau de chauffage se change lentement en eau, et cette eau doit être évacuée. Cette boîte laisse sortir l’eau mais garde la vapeur. Une soupape fermée, pleine de liquide, gonfle quand la vapeur l’atteint et rétrécit quand c’est l’eau.",
  alt: "Une boîte ronde ouverte en son milieu, avec un tuyau qui arrive en haut et un qui part en bas. À l’intérieur, une soupape creuse à longue tige pend dans le tuyau du haut. Son large fond est une mince feuille bombée qui repose sur une barre en travers de la sortie.",
  parts: {
    box: { name: "Boîte", note: "L’eau et la vapeur entrent par le tuyau du haut et sortent par le tuyau du bas. L’anneau sous le tuyau du haut est le siège contre lequel la soupape se ferme." },
    valve: { name: "Soupape creuse", note: "Fermée hermétiquement et remplie de liquide. Sa longue tige monte dans le tuyau du haut, où elle sent si c’est de la vapeur ou de l’eau." },
    skin: { name: "Fond souple", note: "Une mince feuille qui ferme le bas de la soupape et repose sur la barre en travers de la sortie. Regarde-la se bomber vers le bas quand le liquide se réchauffe, ce qui soulève la soupape." },
    bar: { name: "Barre", note: "Un pont en travers de l’ouverture du tuyau de sortie. La soupape s’y appuie, et l’eau s’écoule à côté." }
  },
  controls: { cond: { label: "Eau formée dans les tuyaux", options: { little: "Un peu", lots: "Beaucoup" } } },
  speed: false,
  readouts: { g: "Soupape", t: "Liquide" },
  closed: "Boîte",
  how: [
    "La vapeur arrive par le haut. Tant que la vapeur remplit la boîte, la soupape est poussée contre l’anneau et rien ne peut sortir. L’eau qui arrive s’accumule dans le tuyau du haut, autour de la tige de la soupape. Regarde-la monter.",
    "Le liquide enfermé dans la soupape grossit quand il est chaud et rétrécit quand il refroidit. Chaud, il bombe le mince fond vers le bas sur la barre et soulève la soupape pour la fermer. L’eau est plus froide que la vapeur, donc, quand l’eau s’accumule autour de la tige, le liquide rétrécit. La soupape s’enfonce, et l’eau s’écoule à côté d’elle et sort par le bas. Quand la vapeur suit, la soupape se réchauffe et se ferme de nouveau.",
    "Essaie un peu d’eau, puis beaucoup. Regarde à quelle fréquence la soupape s’ouvre. Choisis Fermée pour voir le purgeur comme il est vu de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La moitié avant est coupée pour que l’intérieur se voie, comme dans la gravure. Le gonflement de la feuille du fond et le mouvement de la soupape sont bien plus grands que dans un vrai purgeur, pour que tu les voies. Les températures, les durées et les dimensions sont inventées. Les points montrent la vapeur et l’eau.",
  values: { " mm": " mm", " °C": " °C" },
  text: "Purgeur de vapeur pour retenir la vapeur, mais permettre l’échappement de l’eau des serpentins et radiateurs à vapeur (brevet Hoard & Wiggin). Il se compose d’une boîte, reliée en A à l’extrémité du serpentin ou du tuyau d’évacuation, ayant une sortie en B, et munie d’une soupape creuse, D, dont le fond est formé d’une membrane flexible. La soupape est remplie de liquide et fermée hermétiquement, et sa membrane repose sur un pont au-dessus du tuyau de sortie. La présence de vapeur dans la boîte extérieure chauffe tellement le liquide de la soupape que la membrane se dilate et soulève la soupape jusqu’au siège a, a. L’eau de condensation qui s’accumule abaisse la température de la soupape ; et, le liquide de la soupape se contractant, la membrane laisse la soupape descendre et évacuer l’eau."
});
