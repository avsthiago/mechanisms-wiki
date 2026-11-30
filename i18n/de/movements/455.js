M507.tr(455, {
  title: "Alte Rotationspumpe",
  lede: "Eine Trommel dreht sich in einem runden Gehäuse und trägt zwei Klappen mit Gelenk, die Ventile. Jedes Ventil schiebt Wasser vom Rohr unten zum Rohr oben. Ein fester Block klappt jedes Ventil zu, damit es vorbeikommt und von vorn beginnen kann.",
  alt: "Ein rundes Gehäuse mit abgenommenem Frontdeckel, ein Rohr tritt unten ein und eines verlässt es oben rechts. Eine hohle orange Trommel in der Mitte trägt zwei grüne gebogene Klappen, die bis zur Gehäusewand reichen, eine links und eine rechts. Ein gelber Block füllt den Raum zwischen Trommel und Wand unten rechts.",
  parts: {
    case: { name: "Zylinder", note: "Das runde Gehäuse. Es steht still. Das Wasser kommt durch das Rohr unten herein und geht durch das Rohr oben rechts hinaus. Der Frontdeckel ist weggelassen, damit du hineinsehen kannst." },
    drum: { name: "Trommel", note: "Das mittlere Teil. Es dreht sich auf seiner Welle und trägt die beiden Ventile. Achte auf den roten Streifen, dann siehst du, wie sie sich dreht." },
    valve: { name: "Ventile", note: "Zwei gebogene Klappen, an der Trommel angelenkt. Jede schwenkt aus, bis ihre Kante an der Gehäusewand reibt, und schiebt das Wasser vor sich her. Eine hat eine rote Kante, der du folgen kannst." },
    block: { name: "Widerlager", note: "Ein fester Block, der die Trommel berührt. Er verhindert, dass Wasser vom oberen Rohr zum unteren zurückrutscht. Seine schräge Oberseite klappt jedes Ventil flach an die Trommel." }
  },
  closed: "Gehäuse",
  readouts: { rpm: "Trommel", valve: "Rotes Ventil" },
  how: [
    "Schau dir die beiden grünen Ventile an. Jedes ist eine gebogene Klappe, an der Trommel angelenkt. Sie schwenkt aus, bis ihre Kante die Gehäusewand berührt. Dann wirkt sie wie eine Tür quer durch den Raum zwischen Trommel und Wand.",
    "Die Trommel dreht sich, und jedes Ventil schiebt das Wasser vor sich her, hier als blaue Punkte gezeigt. Das Wasser geht an der linken Seite hinauf, über den höchsten Punkt und durch das obere Rohr hinaus. Hinter dem Ventil wird der Raum größer, und das saugt neues Wasser durch das untere Rohr herauf.",
    "Der gelbe Block füllt den Raum zwischen den beiden Rohren, das Wasser kann also nicht noch einmal herumlaufen. Aber das Ventil muss an ihm vorbei. Folge dem roten Ventil. Die schräge Oberseite des Blocks klappt es flach in eine Mulde der Trommel. Ist es am Block vorbei, schwenkt es wieder aus und nimmt die nächste Ladung mit. Wähle Geschlossen, um die Pumpe so zu sehen, wie sie von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Frontdeckel ist weggelassen, und das Wasser ist als kleine blaue Kugeln gezeichnet, damit du es fließen siehst. Brown zeigt nicht, was die Ventile ausschwenkt, hier öffnen sie sich also einfach so weit, wie Wand und Block es zulassen. Die genaue Schräge des Blocks, die hohle Trommel mit ihrem Steg und ihrer Welle und alle Größen sind erfunden. Ein wenig Wasser zwischen dem oberen Rohr und dem Block muss am Ventil vorbeirutschen, wenn es sich zusammenklappt, und das zeigt das Modell nicht.",
  values: { "shut": "zu", "open": "offen", "half open": "halb offen" },
  text: "Alte Rotationspumpe. Die untere Öffnung ist der Eingang für das Wasser, die obere der Ausgang. Der mittlere Teil dreht sich mit seinen Ventilen, die genau an der inneren Fläche des äußeren Zylinders anliegen. Der in der unteren Seite des Zylinders gezeigte Vorsprung ist ein Widerlager, das die Ventile schließt, wenn sie diesen Punkt erreichen."
});
