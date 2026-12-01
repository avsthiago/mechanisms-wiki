M507.tr(371, {
  title: "Wendegetrieberad mit Zähnen auf beiden Seiten",
  lede: "Ein kleines Zahnrad dreht sich gleichmäßig in eine Richtung, doch das große Rad dreht sich fast eine ganze Umdrehung hin und dann wieder zurück. Das Rad hat Zähne auf seiner Vorder- und seiner Rückseite, und eine Lücke im Kranz lässt das kleine Rad von einer Seite zur anderen wechseln.",
  alt: "Ein großes senkrechtes Rad. Vier gebogene Speichen tragen eine breite Trommel, und eine dünne Platte verbindet die Trommel mit einem breiten Kranz. Der Kranz trägt Zähne auf beiden Seiten und ist unten links durchgeschnitten. Ein kleines Zahnrad auf einer waagerechten Welle greift links in die Zähne der Vorderseite. Ein Stift am inneren Ende des Ritzels läuft in einer geschlossenen Nut rund um eine Trommel in der Mitte des Rades. Die Welle führt durch ein Lager, das zwischen zwei Schienen gleitet, hinaus zu einer Kurbel.",
  parts: {
    pinion: { name: "Ritzel", note: "Das kleine Zahnrad. Es dreht sich immer in dieselbe Richtung. Ein Stift an seinem inneren Ende läuft in der Nut, sodass seine Zähne auf beiden Seiten in den Zähnen bleiben." },
    wheel: { name: "Wendegetrieberad", note: "Das große Rad. Sein Kranz hat Zähne auf beiden Seiten, und die Zähne laufen an der Lücke um die zwei Enden des Kranzes herum. Eine dünne Platte in der Mitte verbindet den Kranz mit der Führungstrommel, und die Speichen verbinden die Trommel mit der Nabe. Achte auf die rote Markierung, um dem Rad zu folgen, wie es in eine Richtung und zurück geht." },
    slide: { name: "Gleitlager", note: "Der Block, in dem sich die Welle des Ritzels dreht. Er gleitet zwischen zwei Schienen hin und her, sodass das Ritzel von der Vorderseite des Kranzes zur Rückseite wechseln kann. Die Nut bestimmt, wohin er geht." },
    guide: { name: "Führungstrommel", note: "Im Inneren des Kranzes am Rad befestigt. Eine geschlossene Nut läuft an ihrer Vorderseite entlang, um ein Ende der Lücke, an ihrer Rückseite entlang und um das andere Ende. Der Stift am Ende des Ritzels läuft darin." },
    crank: { name: "Kurbel", note: "Der Griff, der das Ritzel dreht. In einer echten Maschine würde ein Motor das tun." }
  },
  readouts: { in: "Ritzel", out: "Rad", face: "Ritzel ist" },
  how: [
    "Dreh die Kurbel, und das kleine Zahnrad, das Ritzel, dreht sich mit. Seine Welle zeigt auf die Mitte des Rades, also treffen seine Zähne auf die Zähne, die auf der Fläche des Kranzes stehen. Im Bild ist es auf der Vorderseite und schiebt das Rad herum.",
    "Kommt die Lücke im Kranz herum, rollt das Ritzel um das gezahnte Ende des Kranzes und durch die Lücke. Nun ist es hinter dem Kranz, auf der Rückseite. Dieselbe Drehung schiebt das Rad jetzt in die andere Richtung. Ein Stift am Ende des Ritzels läuft in einer Nut am Rad. Die Nut hält das Ritzel auf jeder Seite in der richtigen Tiefe und führt es um das Ende des Kranzes.",
    "Schau auf die Anzeige des Rades, während das Ritzel durch die Lücke geht. Das Rad wird langsamer, bleibt stehen und dreht zurück. Ein Minuszeichen heißt die andere Richtung."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Kurbel, das Gleitlager, der Pfosten, der Sockel, die Größen und die Zahl der Zähne sind erfunden. Brown sagt nicht, was das Ritzel hinüberbewegt. Hier führt eine Nut auf einer Trommel im Kranz einen Stift am Ende des Ritzels, wie bei anderen Wendegetrieberädern. Die Zähne um die zwei Enden des Kranzes sind etwas geneigt und etwas dünner und kürzer, damit das Ritzel sie sauber trifft, wenn es herumläuft.",
  values: { "in front": "vorn", "behind": "hinten", "crossing": "wechselt" },
  text: "Abwandlung der Wendegetriebebewegung. Das große Rad ist auf beiden Seiten gezahnt, und eine abwechselnde Kreisbewegung wird durch die gleichmäßige Umdrehung des Ritzels erzeugt, das durch eine Öffnung links in der Figur von einer Seite des Rades zur anderen übergeht."
});
