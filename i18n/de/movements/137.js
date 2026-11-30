M507.tr(137, {
  title: "Expansionsexzenter",
  lede: "Eine unrunde Kurvenscheibe dreht sich auf einer Welle zwischen zwei kleinen Rollen. Die Rollen sitzen an einem gegabelten Arm, der angehoben und fallen gelassen wird, wenn sich die Scheibe dreht. Eine Stange am Arm bewegt den Schieber einer Dampfmaschine.",
  alt: "Eine unrunde Scheibe auf einer Welle sitzt zwischen zwei kleinen Rädern an den Spitzen eines C-förmigen Arms. Vom C läuft ein langer Arm nach rechts und endet in einem Ring, an dem eine Stange herabhängt. Eine zweite Stange hängt vom unteren Rad herab.",
  parts: {
    cam: { name: "Kurvenscheibe auf der Welle", note: "Eine unrunde Scheibe, auf der Welle befestigt. In manchen Richtungen ist sie breiter als in anderen. Der rote Zapfen markiert eine Seite. Achte darauf, wie er rundläuft." },
    arm: { name: "Gegabelter Arm", note: "Ein C-förmiger Arm mit einem langen Arm nach rechts. Er kann sich nur auf und ab bewegen, weil die Stangen darunter in Führungen gleiten." },
    rollers: { name: "Rollen", note: "Zwei kleine Räder an den Spitzen des C. Eines rollt oben auf der Scheibe und eines darunter. Sie lassen nie los." },
    rod: { name: "Schieberstange", note: "Hängt am Ring am Ende des langen Arms. In einer Maschine würde sie den Schieber auf und ab bewegen." }
  },
  controls: { a: { label: "Form der Scheibe", options: { "1.5": "Sanft", "2.67": "Flache Spitze", "5.5": "Buckelig" } } },
  readouts: { y: "Höhe des Arms", v: "Tempo des Arms" },
  how: [
    "Die Welle dreht die Scheibe. Die Scheibe ist nicht rund, also drückt sie im Vorbeigehen auf die beiden Rollen. Achte auf den roten Zapfen.",
    "Eine Rolle sitzt über der Scheibe und eine darunter. Der Abstand zwischen ihnen ist genauso breit wie die Scheibe, beide Rollen berühren sie also den ganzen Weg herum. Schwingt der breite Teil nach oben, hebt er den Arm. Schwingt er nach unten, fällt der Arm. Die Stangen unten gleiten in Führungen, der Arm geht also gerade auf und ab und nie seitwärts.",
    "Die Buckel lassen den Arm schneller und langsamer werden. Probiere Sanft, Flache Spitze und Buckelig aus und achte auf das Tempo des Arms."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Führungen, der Ständer hinter der Welle, die zweite Stange unter der unteren Rolle, der Sockel und die Maße sind erfunden. Browns Schieberstange läuft über den Rand der Zeichnung hinaus. Die Scheibe ist so geformt, dass ihre Breite sich nie ändert, damit beide Rollen sie berühren. Die drei Scheibenformen wurden zum Vergleich ergänzt.",
  text: "In Frankreich verwendeter Expansionsexzenter zum Antrieb des Schiebers einer Dampfmaschine. Der Exzenter sitzt fest auf der Kurbelwelle und teilt dem gegabelten schwingenden Arm die Bewegung mit, an dessen unterem Ende die Schieberstange befestigt ist."
});
