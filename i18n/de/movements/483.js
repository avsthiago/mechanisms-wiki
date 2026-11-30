M507.tr(483, {
  title: "Trockener Gaszähler",
  lede: "Dieser Zähler misst Gas ganz ohne Wasser. Das Gas füllt abwechselnd zwei Paare von Lederbälgen und schiebt ihre Platten hin und her. Die Platten bewegen ein Ventil, das das Gas zum nächsten Balg leitet, und jede Füllung wird gezählt.",
  alt: "Ein Gestell mit einem Brett nahe der Oberkante. Unter dem Brett sitzen zwei runde Lederbälge nebeneinander, jeder durch eine runde Platte in der Mitte in zwei Hälften geteilt. Senkrechte Stangen hinter den Bälgen werden von den Platten gewippt. Über dem Brett sitzt ein rundes Ventil unter einer kleinen Brücke, darüber eine Kurbel, die durch Laschen mit den Stangen verbunden ist.",
  parts: {
    bellows: { name: "Bälge", note: "Lederbeutel, zwei auf jeder Seite. Jeder füllt sich mit Gas und wird dann wieder leer gedrückt. Ihre Größe ist bekannt." },
    plates: { name: "Platten und senkrechte Stangen", note: "Jede bewegliche Platte wird vom Gas hin und her geschoben. Arme drehen die senkrechte Stange hinter ihr ein Stück in jede Richtung." },
    links: { name: "Kurbel und Laschen", note: "Laschen von den beiden Stangen drehen eine Kurbel. Ihre beiden Zapfen liegen eine Vierteldrehung auseinander, also bleibt die Kurbel nie stecken. Achte auf die rote Markierung." },
    valve: { name: "Ventil", note: "Dreht sich mit der Kurbel. Es lässt Gas in die Beutel, die sich füllen, und aus den Beuteln, die sich leeren." }
  },
  readouts: { f: "Füllungen", v: "Gas" },
  speed: { label: "Gasstrom", unit: " Umdr./min" },
  how: [
    "Jede bewegliche Platte teilt ihre Seite in zwei Lederbeutel. Das Ventil lässt Gas in einen Beutel, und das Gas schiebt die Platte weiter. Der Beutel auf der anderen Seite der Platte wird zusammengedrückt, und sein Gas geht ins Haus. Dann vertauscht das Ventil die beiden.",
    "Die Platten können von allein nichts drehen, also wippt jede eine senkrechte Stange hinter sich. Laschen von den oberen Enden der beiden Stangen drehen die Kurbel, und die Kurbel dreht das Ventil. Die beiden Seiten bewegen sich eine Vierteldrehung versetzt, also drückt immer eine Platte kräftig, während die andere am Ende ihres Hubs umkehrt.",
    "Jeder Beutel fasst eine bekannte Menge Gas, also zählt jede Füllung gleich viel. Ändere den Gasstrom: Die Platten bewegen sich schneller, aber das Gas, das mit jeder Füllung gezählt wird, bleibt gleich."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Browns Ventil ist ein Schieber; hier ist es als rundes, drehendes Ventil gezeichnet, und seine Kanäle sind nicht zu sehen. Die Arme, die Laschen, die Brücke über dem Ventil, die Größen und die Gasmenge pro Umdrehung sind erfunden. Das Zählwerk ist weggelassen; die Anzeigen übernehmen seine Aufgabe.",
  values: {},
  text: "Trockener Gaszähler. Besteht aus zwei balgartigen Kammern A, A', die abwechselnd mit Gas gefüllt und durch ein Ventil B entleert werden, etwa wie der Schieber einer Dampfmaschine, bewegt von den Kammern A, A'. Da der Fassungsraum der Kammern bekannt ist und die Zahl ihrer Füllungen durch ein Zählwerk festgehalten wird, wird die durchgehende Gasmenge auf den Zifferblättern angezeigt."
});
