M507.tr(86, {
  title: "Pumpenrad mit Klinke",
  lede: "Eine Welle, die sich ständig dreht, betreibt eine Pumpe, die auf und ab gehen muss. Einmal pro Umdrehung hakt eine Klinke das Rad an der Welle ein und hebt den Pumpeneimer. Dann lässt sie los, und der Eimer fällt durch sein eigenes Gewicht zurück.",
  alt: "Ein Speichenrad auf einem A-förmigen Ständer, von seiner linken Seite hängt ein Seil zu einem Pumpeneimer in einem Zylinder. Ein roter Hebel ist am Rad angelenkt. Ein Arm auf der Welle hakt ihn ein, und ein Block unter dem Balken darüber schlägt ihn frei.",
  parts: {
    cam: { name: "Antriebswelle und Kurvenscheibe", note: "Die Welle dreht sich ständig. Der darauf befestigte Arm, eine Kurvenscheibe, kommt einmal pro Umdrehung herum und zieht an der Klinke." },
    wheel: { name: "Rad", note: "Dreht sich lose auf der Welle. Das Seil ist an seinem Kranz festgebunden, die Drehung hebt also den Eimer." },
    catch: { name: "Klinke", note: "Ein Hebel mit Haken, am Rad angelenkt. Achte darauf, wie sein Haken die Kurvenscheibe fasst und dann abrutscht, wenn sein Schwanz den Anschlag trifft." },
    stop: { name: "Anschlag", note: "Ein Block, unter dem Balken befestigt. Er schlägt gegen den Schwanz der Klinke, damit der Haken loslässt." },
    rope: { name: "Seil", note: "Am Kranz des Rades festgebunden. Es wickelt sich auf, während das Rad herumgezogen wird, und ab, wenn der Eimer fällt." },
    pump: { name: "Pumpenstange und Eimer", note: "Gleitet im Pumpenzylinder auf und ab. Sein Gewicht dreht das Rad zurück." }
  },
  controls: { stop: { label: "Anschlag", options: { left: "Weiter links", drawn: "Wie gezeichnet", right: "Weiter rechts" } } },
  closed: "Pumpe",
  readouts: { c: "Klinke", b: "Eimer", n: "Hübe" },
  how: [
    "Die Welle und der Arm darauf, die Kurvenscheibe, drehen sich ständig. Das große Rad sitzt lose auf der Welle, es muss ihr also nicht folgen. Wenn die Kurvenscheibe herumkommt, trifft sie den Haken der roten Klinke und zieht das Rad mit. Das Rad wickelt das Seil auf und hebt den Eimer.",
    "Während sich das Rad dreht, schwingt der Schwanz der Klinke zum Anschlag unter dem Balken. Der Anschlag drückt den Schwanz zurück, sodass der Haken nach außen kippt und vom Ende der Kurvenscheibe rutscht. Nun ist das Rad frei. Der schwere Eimer fällt und dreht das Rad zurück, bis der Eimer unten ruht. Die Kurvenscheibe läuft weiter und fasst bei ihrer nächsten Umdrehung wieder zu.",
    "Probiere aus, den Anschlag weiter nach links zu schieben, dann weiter nach rechts. Achte darauf, wie hoch der Eimer steigt, bevor die Klinke loslässt. Wähle Geschlossen, um die Pumpe so zu sehen, wie sie von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Pumpenzylinder, der zweite Ständer hinter dem Rad und die Form der Kurvenscheibe sind erfunden. Brown zeichnet Seile auf beiden Seiten des Rades, hier hängt ein Seil von der linken Seite des Kranzes. Eine leichte Feder, nicht gezeigt, hält die Klinke gegen einen kleinen Stift am Rad zurück. Die Maschine, die die Welle dreht, ist weggelassen. Die Wahl des Anschlagortes wurde hinzugefügt, um zu zeigen, was sie ändert.",
  values: { "Hooked": "Eingehakt", "Free": "Frei", "Waiting": "Wartet" },
  text: "Eine Art, eine Hubpumpe durch Drehbewegung zu betreiben. Ein Seil, das die Pumpenstange trägt, ist am Rad A befestigt, das lose auf der Welle läuft. Die Welle trägt eine Kurvenscheibe C und hat eine stetige Drehbewegung. Bei jeder Umdrehung fasst die Kurvenscheibe die Hakenklinke B, die am Rad befestigt ist, und zieht sie samt dem Rad herum und hebt das Seil, bis die Klinke mit ihrem äußersten Ende auf den feststehenden Anschlag darüber trifft, wodurch die Klinke freigegeben wird und das Rad durch das Gewicht des Pumpeneimers zurückgeführt wird."
});
