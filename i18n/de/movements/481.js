M507.tr(481, {
  title: "Nasser Gaszähler",
  lede: "Dieser Zähler misst, wie viel Gas in ein Haus strömt. In einem halb mit Wasser gefüllten Gehäuse dreht sich eine Trommel mit vier gebogenen Kammern, während das Gas die Kammern nacheinander füllt. Bei jeder Umdrehung strömt gleich viel Gas durch, also misst das Zählen der Umdrehungen das Gas.",
  alt: "Ein rundes Gehäuse von vorn gesehen, die Vorderseite ist aufgeschnitten. Es ist bis etwas über die Mitte mit Wasser gefüllt. Darin ist eine Trommel durch gebogene Wände, die sich von der Mitte spiralförmig nach außen ziehen, in vier Kammern geteilt. Ein Rohr tritt in der Mitte ein und biegt nach oben, sodass seine Öffnung knapp über dem Wasser liegt.",
  parts: {
    drum: { name: "Trommel", note: "Vier Kammern mit gebogenen Wänden. Jede Kammer hat nahe der Mitte eine Tür und am äußeren Rand einen Schlitz. Achte auf die rote Markierung, um die Umdrehungen zu zählen." },
    case: { name: "Gehäuse", note: "Ein geschlossener Kasten, bis etwas über die Mitte mit Wasser gefüllt. Das gemessene Gas verlässt ihn oben." },
    pipe: { name: "Einlassrohr", note: "Bringt das Gas durch die hohle Achse der Trommel hinein und biegt dann nach oben, sodass seine Öffnung über dem Wasser liegt." }
  },
  readouts: { n: "Trommelumdrehungen", v: "Gas" },
  speed: { label: "Gasstrom", unit: " Umdr./min" },
  closed: "Gehäuse",
  how: [
    "Das Gas kommt in der Mitte aus dem Rohr, knapp über dem Wasser. Dort steht die Tür einer Kammer für das Gas offen, und das Gas füllt diese Kammer. Das dunklere Grau zeigt frisches Gas. Der äußere Schlitz der Kammer liegt noch unter Wasser, also kann das Gas nicht entweichen.",
    "Gas ist leicht und Wasser ist schwer. Das eingeschlossene Gas auf einer Seite der Trommel lässt diese Seite aufschwimmen, und die Trommel dreht sich. Dabei taucht die Tür dieser Kammer unter Wasser und schließt sich. Der Schlitz kommt aus dem Wasser, und das Gas strömt heraus, hier heller gezeigt. Dann sinkt die Kammer und füllt sich wieder mit Wasser.",
    "Jede Kammer fasst eine bekannte Menge Gas, also ist jede Umdrehung der Trommel eine bekannte Menge. Ein Zählwerk an der Achse addiert die Umdrehungen. Ändere den Gasstrom: Die Trommel dreht sich schneller, aber jede Umdrehung misst weiterhin gleich viel. Wähle Geschlossen, um den Zähler so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Vorderseite von Gehäuse und Trommel ist aufgeschnitten. Die Form der Wände, die Schlitze, der Auslass oben, die Füße und die Gasmenge pro Umdrehung sind erfunden. Das Zählwerk ist weggelassen; die Anzeigen übernehmen seine Aufgabe. In einem echten Zähler steht das Wasser in einer sich füllenden Kammer etwas tiefer als außen.",
  values: {},
  text: "Nasser Gaszähler. Das feststehende Gehäuse A ist bis über die Mitte mit Wasser gefüllt. Die innere, sich drehende Trommel ist in vier Kammern B, B geteilt, mit Einlässen rund um das mittlere Rohr a, das das Gas durch einen der hohlen Zapfen der Trommel einführt. Dieses Rohr ist nach oben gebogen, um das Gas über dem Wasser einzulassen, wie der Pfeil nahe der Mitte der Abbildung anzeigt. Wenn das Gas nacheinander in die Kammern B, B eintritt, dreht es die Trommel in Richtung des Pfeils nahe ihrem Umfang und verdrängt dabei das Wasser aus ihnen. Wenn die Kammern darüber hinweglaufen, füllen sie sich wieder mit Wasser. Da der Rauminhalt der Kammern bekannt ist und die Zahl der Umdrehungen der Trommel durch ein Zählwerk festgehalten wird, wird die Menge des durch den Zähler strömenden Gases angezeigt."
});
