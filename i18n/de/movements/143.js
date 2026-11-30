M507.tr(143, {
  title: "Gleitende Schnecke und Querbewegung",
  lede: "Eine drehende Welle treibt eine Schraube an, Schnecke genannt, die ein Zahnrad dreht, Schneckenrad genannt. Das Rad und die Schnecke sitzen zusammen auf einem kleinen Rahmen. Eine Stange vom Rad zu einem festen Pfosten schiebt den Rahmen hin und her. Ein gleichmäßiges Drehen wird zu einem Hin-und-her-Gleiten.",
  alt: "Eine lange waagerechte Welle, von zwei aufrechten Pfosten gehalten, mit einer Riemenscheibe am linken Ende. Eine kurze Schraube sitzt auf der Welle über einem Zahnrad. Ein kleiner Rahmen hält beide und gleitet auf einer Stange. Eine Stange verbindet einen Stift am Rad mit dem rechten Pfosten.",
  parts: {
    worm: { name: "Antriebswelle und Schnecke", note: "Die Riemenscheibe dreht die lange Welle. Die Schnecke gleitet an ihr entlang, wird aber mitgedreht. Achte auf die roten Streifen, dann siehst du, wie sich die Welle dreht." },
    wheel: { name: "Schneckenrad", note: "Die Schnecke dreht dieses Rad langsam. Ein Stift nahe am Rand hält ein Ende der Stange. Achte auf den roten Zahn." },
    frame: { name: "Verschiebbarer Rahmen", note: "Ein kleiner Rahmen, der die Schnecke und das Rad hält. Er gleitet hin und her an einer Stange des festen Gestells." },
    rod: { name: "Pleuel", note: "Eine Stange vom Stift am Rad zum festen Pfosten rechts. Läuft der Stift um, schiebt und zieht die Stange den Rahmen. Achte auf den roten Streifen." }
  },
  controls: { pin: { label: "Stift am Rad", options: { "20": "Nahe der Mitte", "33": "Auf halbem Weg", "45": "Nahe am Rand" } } },
  readouts: { in: "Welle", wh: "Rad", sl: "Rahmen" },
  speed: { label: "Drehzahl der Welle" },
  how: [
    "Dreh die Riemenscheibe, dann dreht die lange Welle die Schnecke. Die Schnecke gleitet auf der Welle, kann sich aber nicht auf ihr drehen, weil eine Feder in ihrer Nabe in eine Nut der Welle passt. Ihr Gewinde schiebt die Zähne des Rads weiter, einen Zahn pro Umdrehung.",
    "Das Rad und die Schnecke sitzen in einem kleinen Rahmen, der auf einer Stange gleitet. Das Rad hat einen Stift nahe am Rand. Eine Stange verbindet diesen Stift mit dem festen Pfosten rechts. Dreht sich das Rad, schwingt der Stift herum, und die Stange schiebt und zieht den Rahmen.",
    "Die Schnecke wird mit dem Rahmen mitgetragen, bleibt also im Gleichschritt mit dem Rad. Probiere den Stift nahe der Mitte aus, dann nahe am Rand, und vergleiche, wie weit der Rahmen gleitet."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Pfosten, der Sockel, die Stange, die Maße, die Zähnezahl und die Stellen des Stifts sind erfunden. Die Feder und die Nut sind nicht gezeichnet, die Schnecke dreht sich einfach mit der Welle. Das Rad hat einfache gerade Zähne, wie gezeichnet. Ein echtes Schneckenrad hat schräge, hohle Zähne.",
  text: "Kreisbewegung wird in eine wechselnde geradlinige Bewegung verwandelt. Die Bewegung wird durch die Riemenscheibe links auf die Schneckenwelle übertragen. Die Schnecke gleitet auf der Welle, wird aber durch eine in die Welle geschnittene Nut und eine Feder in der Nabe der Schnecke mitgedreht. Die Schnecke wird von einem kleinen verschiebbaren Rahmen getragen, der auf einer waagerechten Stange des festen Gestells gleitet, und der verschiebbare Rahmen trägt auch das Zahnrad, in das die Schnecke greift. Ein Ende eines Pleuels ist rechts am festen Gestell befestigt und das andere an einem im Zahnrad sitzenden Zapfen. Beim Drehen der Schneckenwelle wird die Drehbewegung von der Schnecke auf das Rad übertragen, das beim Umlaufen vom Pleuel zu einer wechselnden Querbewegung gezwungen wird."
});
