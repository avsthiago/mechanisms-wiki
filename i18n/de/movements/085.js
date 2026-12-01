M507.tr(85, {
  title: "Erzstampfe",
  lede: "Eine schwere aufrechte Stange wird von gebogenen Armen auf einer sich drehenden Welle angehoben und dann fallen gelassen. Sie fällt durch ihr eigenes Gewicht und trifft das Gestein darunter. Solche Mühlen zerkleinerten einst Erz, um das Metall herauszuholen.",
  alt: "Ein hohes Gestell mit gebogener Rückseite. Links davon gleitet in zwei Führungen eine aufrechte Stange mit einem schweren glockenförmigen Fuß. Ein kleiner Block ragt aus der Stange, und zwei gebogene Arme auf einer Welle daneben greifen abwechselnd unter den Block.",
  parts: {
    shaft: { name: "Antriebswelle und Daumen", note: "Die Welle dreht sich ständig. Ihre gebogenen Arme, Daumen genannt, greifen unter den Block an der Stange und heben sie an." },
    stamp: { name: "Stampfe", note: "Eine schwere Stange mit einem dicken Fuß. Sie gleitet in zwei Führungen am Gestell auf und ab." },
    tappet: { name: "Hebeblock", note: "Ein Block, an der Stange befestigt, ein Mitnehmer. Achte darauf, wie der Daumen darunter gleitet, ihn anhebt und dann wegrutscht." },
    die: { name: "Unterlage", note: "Der harte Block, auf den die Stampfe fällt. Das Erz, das zerkleinert werden soll, liegt darauf." }
  },
  controls: { n: { label: "Daumen auf der Welle", options: { "1": "Einer", "2": "Zwei", "3": "Drei" } } },
  readouts: { t: "Welle", b: "Schläge" },
  how: [
    "Die Welle dreht sich im Uhrzeigersinn. Ein Daumen kommt unter den Block an der Stange und hebt die ganze Stampfe an. Dann rutscht die Spitze des Daumens unter dem Block weg.",
    "Nichts hält die Stampfe nun oben, sie fällt also durch ihr eigenes Gewicht und trifft mit einem Knall die Unterlage. Dort liegt sie, bis der nächste Daumen kommt. Der Rand des Daumens ist gebogen, damit er in gleichmäßigem Tempo gerade nach oben schiebt, ohne die Stange seitlich zu stoßen.",
    "Jeder Daumen gibt bei jeder Umdrehung der Welle einen Schlag. Probiere einen Daumen aus, dann drei, und zähle die Schläge in einer Umdrehung."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Unterlage, das Lager, das die Welle hält, die Form der Daumen, die Größen und das Gewicht der Stampfe sind erfunden. Der Block sitzt vor der Stange, damit die Daumen daneben vorbeigehen können. Einer und drei Daumen wurden zum Vergleichen hinzugefügt.",
  values: { " turns": " Umdrehungen" },
  text: "Eine aussetzende abwechselnde geradlinige Bewegung wird der Stange A durch die stetige Drehung der Welle erteilt, die die zwei Nocken oder Daumen trägt, welche auf den Ansatz B der Stange wirken und sie dadurch anheben. Die Stange fällt durch ihr eigenes Gewicht herab. Verwendet für Erzstampfen oder Pochwerke und für Hämmer."
});
