M507.tr(279, {
  title: "Kurbel und geschlitzter Kreuzkopf",
  lede: "Ein Kurbelzapfen trägt einen Block, der in einem hohen Schlitz auf und ab gleitet. Der geschlitzte Rahmen, Kreuzkopf genannt, wird von Seite zu Seite geschoben. So wird eine Drehbewegung zu einem geraden Hin und Her.",
  alt: "Ein Rahmen mit einem hohen senkrechten Schlitz und einer Stange an jeder Seite. Im Schlitz umschließt ein Block aus Futterstücken und Keilen einen runden Kurbelzapfen. Dahinter dreht sich ein Kurbelarm auf einer Welle.",
  parts: {
    crank: { name: "Kurbel und Welle", note: "Eine Welle mit einem kurzen Arm am Ende. Der Zapfen am fernen Ende des Arms läuft im Kreis." },
    wrist: { name: "Kurbelzapfen", note: "Der Zapfen, der die Büchse trägt. Sieh zu, wie er sich dreht. Sein schraffiertes Ende ist wie in Browns Bild gezeichnet." },
    head: { name: "Kreuzkopf", note: "Ein Rahmen mit einem hohen Schlitz. Seine beiden Stangen gleiten durch Führungen hin und her, deshalb kann er sich nur seitwärts bewegen." },
    box: { name: "Gleitblock", note: "Umschließt den Zapfen und gleitet im Schlitz auf und ab. Zwei Futterstücke halten den Zapfen, und zwei Keile füllen den Raum bis zum Schlitz. Schrauben stellen die Keile ein." }
  },
  controls: { r: { label: "Kurbelradius", presets: { "20": "Kurz", "38": "Mittel", "55": "Lang" } } },
  readouts: { a: "Kurbel gedreht", x: "Kreuzkopf", y: "Block im Schlitz" },
  how: [
    "Der Kurbelzapfen läuft im Kreis. Die Büchse auf dem Zapfen läuft mit ihm. Aber der Schlitz lässt die Büchse nur auf und ab gleiten. Also schiebt die Büchse stattdessen den Kreuzkopf zur Seite.",
    "Der Kreuzkopf geht zu jeder Seite genauso weit wie der Zapfen, nicht weiter. Er ist am schnellsten, wenn der Zapfen auf Höhe der Welle ist. Er bleibt kurz stehen, wenn der Zapfen am höchsten oder tiefsten Punkt ist. Die Büchse besteht aus zwei Futterstücken und zwei Keilen. Verschleißen sie, drücken die Schrauben die Keile weiter hinein, sodass die Büchse den Schlitz wieder ausfüllt.",
    "Probiere einen kurzen Radius aus, dann einen langen. Der Zapfen läuft auf einem kleineren Kreis, deshalb bewegt sich der Kreuzkopf einen kürzeren Weg. Sieh auch, wie der Block einen kürzeren Weg im Schlitz gleitet."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur den Kreuzkopf, die Büchse und den Zapfen. Der Kurbelarm, seine Welle und sein Lager, die Führungen, der Sockel und alle Größen sind erfunden. Die Keile und Schrauben sind gezeichnet, bewegen sich aber nicht. Browns Bild ist eine Ansicht entlang der Welle, und das Modell ist genauso gebaut.",
  values: {},
  text: "Kurbel und geschlitzter Kreuzkopf, mit Claytons gleitender Lagerbüchse am Kurbelzapfen. Diese Büchse besteht aus zwei konischen Futterstücken und zwei konischen Keilen, die durch Schrauben einstellbar sind. Sie dienen zugleich dazu, die Büchse am Zapfen festzuziehen und sie dem Schlitz im Kreuzkopf anzupassen, wenn Büchse und Zapfen verschleißen."
});
