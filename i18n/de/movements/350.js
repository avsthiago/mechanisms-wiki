M507.tr(350, {
  title: "Hebel-Schiebebewegung",
  lede: "Ein langer Hebel mit einem Schlitz an jedem Ende schwingt um einen Stift, der auf einem Stab sitzt. Ein Schlitz hält einen Stift, der still steht. Der andere hält einen Stift, der von Seite zu Seite läuft. Der Hebel schiebt dann den Stab in seinen Führungen hin und her.",
  alt: "Ein schräger Hebel mit einem Schlitz an jedem Ende liegt quer über einem flachen, waagerechten Stab. Der obere Schlitz hält einen Stift, der an der Wand befestigt ist. Der untere Schlitz hält einen Stift an einem kleinen Schlitten, der an einer Schiene entlangläuft. Die Mitte des Hebels ist an einem Ständer auf dem Stab angelenkt, der in zwei Führungen gleitet.",
  parts: {
    slide: { name: "Beweglicher Stift", note: "Ein Stift an einem kleinen Schlitten, der an einer Schiene entlangläuft. Er ist das Teil, das von Seite zu Seite geschoben wird." },
    lever: { name: "Hebel", note: "Hat einen Schlitz an jedem Ende und ist in der Mitte am Stab angelenkt. Er lehnt sich erst in die eine Richtung, dann in die andere." },
    bar: { name: "Stab", note: "Der flache Stab, der in zwei Führungen gleitet. Achte darauf, wie er hin und her geht." },
    pin: { name: "Fester Stift", note: "Bewegt sich nicht. Er sitzt im oberen Schlitz, und der Hebel gleitet beim Lehnen an ihm entlang." }
  },
  controls: { reach: { label: "Wie weit der bewegliche Stift läuft", presets: { 20: "Kurz", 45: "Mittel", 55: "Lang" } } },
  readouts: { d: "Beweglicher Stift", b: "Stab", t: "Hebelneigung" },
  how: [
    "Schau auf den Hebel. Sein oberer Schlitz gleitet über den festen Stift, deshalb kann sich der Hebel nur um diesen Stift lehnen. Der bewegliche Stift im unteren Schlitz schiebt das untere Ende des Hebels nach links und rechts, und der Hebel lehnt sich mit.",
    "Die Mitte des Hebels ist an einem Ständer auf dem Stab angelenkt. Wenn sich der Hebel lehnt, wird dieser Stift seitwärts mitgenommen, und er nimmt den Stab mit. Der Stab liegt näher am festen Stift als der bewegliche Stift, deshalb bewegt er sich viel weniger als der bewegliche Stift.",
    "Probiere die drei Einstellungen des Reglers aus. Ein längerer Weg lässt den Hebel stärker lehnen und den Stab weiter laufen, aber der Stab bewegt sich immer weniger als der bewegliche Stift."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt keinen Antrieb für den unteren Stift, deshalb wurde ein Schlitten auf einer Schiene hinzugefügt, der von selbst hin und her läuft. Die Wand, die Schiene, die Führungen, der Ständer auf dem Stab und alle Maße sind erfunden. Der Ständer ist kürzer geschnitten als in der Zeichnung, damit er am festen Stift vorbeikommt.",
  values: { " deg": " Grad" },
  text: "Schiebe- oder Hin-und-her-Bewegung. Wenn der Stift im oberen Schlitz still steht und der im unteren Schlitz in Richtung der waagerechten gestrichelten Linie bewegt wird, gibt der Hebel durch seine Verbindung mit dem Stab diesem eine schiebende Bewegung in seinen Führungen a, a."
});
