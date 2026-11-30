M507.tr(339, {
  title: "Geradführung mit gleitendem Ende",
  lede: "Bei einer Maschine ohne Balken schiebt die Kolbenstange eine Kurbel über sich. Ihr oberes Ende muss trotzdem gerade auf und ab gehen. Hier gleitet ein Ende eines Stabes in einem geraden Schlitz, und eine Lenkerstange hält die Mitte des Stabes. Das andere Ende des Stabes bewegt sich dann auf einer vollkommen geraden Linie.",
  alt: "Ein gewölbtes, durchsichtiges Maschinengestell mit einer Kurbel oben und einem Zylinder unten. Ein gelber Stab läuft von einem grünen Block, der links in einem Schlitz gleitet, zur roten Kolbenstange rechts. Eine orange Lenkerstange verbindet die Mitte des gelben Stabes mit einem festen Bolzen am Gestell. Eine dunkle Linie zeigt den geraden Weg des oberen Endes der Kolbenstange.",
  parts: {
    crank: { name: "Kurbel und Pleuel", note: "Die Kurbel dreht sich oben im Gestell. Das Pleuel verbindet sie mit dem oberen Ende der Kolbenstange." },
    bar: { name: "Gleitstab", note: "Ein Ende gleitet am Schlitz entlang, das andere ist am oberen Ende der Kolbenstange angelenkt. Die Lenkerstange hält seine Mitte." },
    radius: { name: "Lenkerstange", note: "Schwingt um einen festen Bolzen am Gestell. Ihre Länge ist gleich der Hälfte des Gleitstabs." },
    slide: { name: "Gleitblock", note: "Führt das Ende des Gleitstabs am geraden Schlitz links entlang." },
    piston: { name: "Kolbenstange", note: "Geht nach unten in den Zylinder. Achte auf den roten Stift an ihrem oberen Ende: Die dunkle Linie ist sein Weg." }
  },
  controls: { k: { label: "Länge der Lenkerstange", presets: { 96: "Kürzer", 100: "Wie gezeichnet", 104: "Länger" } } },
  readouts: { off: "Abweichung", y: "Kolben" },
  closed: "Zylinder",
  how: [
    "Der Gleitblock hält ein Ende des gelben Stabes auf einer geraden Linie. Die Lenkerstange ist an der Mitte des gelben Stabes angelenkt. Sie ist genau halb so lang wie der gelbe Stab, und ihr fester Bolzen sitzt auf der Linie des Schlitzes.",
    "Der feste Bolzen, das gleitende Ende und das Kolbenende sind also alle gleich weit vom mittleren Bolzen entfernt. Sie liegen auf einem Kreis um ihn. Der Schlitz geht durch den festen Bolzen, deshalb muss das Kolbenende auf der senkrechten Linie durch diesen Bolzen bleiben. Es ist nicht nur fast gerade, sondern wirklich gerade.",
    "Schau auf die Anzeige Abweichung. Wie gezeichnet bleibt sie bei null. Probiere Kürzer oder Länger aus. Nun läuft der rote Stift seitlich vom festen Bolzen auf einer Linie, die nicht mehr ganz gerade ist. Die Kolbenstange muss sich neigen, um ihr zu folgen. Wähle Geschlossen, um den Zylinder so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Gestell ist flach und durchsichtig gezeichnet, und die Kurbel, der Zylinder und alle Maße sind passend zur Zeichnung erfunden. Der feste Bolzen sitzt ein wenig über dem oberen Ende des Hubs, damit sich die Teile nie darauf stapeln. Die anderen Längen der Lenkerstange wurden zum Vergleich hinzugefügt.",
  text: "Geradführung für direkt wirkende Maschinen. Hier ist das Ende des Stabes B, C mit der Kolbenstange verbunden, und das Ende B gleitet in einem festen Schlitz D. Die Lenkerstange F, A ist bei F mit einem festen Drehpunkt verbunden und bei A, in der Mitte zwischen den Enden von B, C."
});
