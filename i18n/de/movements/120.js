M507.tr(120, {
  title: "Zahnbacken",
  lede: "Zwei gebogene Backen schwingen auf einem Stift, wie eine Zange. Jede Backe wird von einem Zahnarm bewegt, und eine kleine Welle dreht beide Arme. Dreht man die Welle ein wenig, schließen sich die Backen um alles, was zwischen ihnen ist, und sie greifen sehr fest zu.",
  alt: "Zwei gebogene Backen öffnen sich nach oben wie ein C, an einem runden Stift verbunden. Unter dem Stift stehen sich ein kleiner Zahnarm und ein gebogener Zahnkranz gegenüber. Eine Welle mit zwei kleinen Zahnrädern sitzt zwischen ihnen, jedes Zahnrad berührt einen davon. Rote Markierungen zeigen die Backenspitzen.",
  parts: {
    drive: { name: "Welle und Ritzel", note: "Eine Welle trägt zwei kleine Zahnräder, die Ritzel. Jedes Ritzel berührt einen Zahnarm, deshalb bewegt eine Umdrehung der Welle beide." },
    driven: { name: "Backe mit Außenzähnen", note: "Die linke Backe. Ihr Arm hat Zähne am Außenrand, und das obere Ritzel schiebt sie. Achte auf die rote Spitze." },
    out: { name: "Backe mit Innenzähnen", note: "Die rechte Backe. Ihr Arm ist ein gebogener Kranz mit Zähnen am Innenrand, und das untere Ritzel schiebt sie." }
  },
  controls: { work: { label: "Zwischen den Backen", options: { none: "Nichts", rod: "Dünne Stange", bar: "Dicker Balken" } } },
  readouts: { turns: "Welle", gap: "Backenabstand" },
  how: [
    "Die Welle dreht beide Ritzel. Das obere Ritzel schiebt den Arm mit den Außenzähnen in die eine Richtung. Das untere Ritzel schiebt den Kranz mit den Innenzähnen in die andere Richtung. So schwingen die beiden Backen aufeinander zu.",
    "Die Ritzel sind klein und die Arme groß, deshalb dreht sich die Welle etwa viermal für eine Umdrehung einer Backe. Jede Backe bewegt sich langsam, drückt aber mit etwa der vierfachen Kraft, mit der die Welle gedreht wird. Deshalb greifen die Backen so fest zu.",
    "Probiere Nichts aus, dann Dünne Stange, dann Dicker Balken. Die Backen halten an, wenn sie ihn berühren, und die Welle bleibt mit ihnen stehen. Achte auf den Abstand und die Umdrehungen der Welle."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die beiden Backen, die beiden Zahnarme und die Welle. Der Stift, die Platte, die Maße und die Zahl der Zähne sind erfunden. Die beiden Arme liegen hintereinander, damit sie sich nicht berühren. Die Welle schwingt hin und her, weil die Arme nur ein kurzes Stück Zähne haben. Die Stange und der Balken wurden hinzugefügt, um das Zupacken der Backen zu zeigen.",
  values: { " turns": " Umdrehungen" },
  text: "Jede Backe ist an einem der beiden Segmente befestigt, von denen das eine Außenzähne und das andere Innenzähne hat. Dreht man die Welle, die die beiden Ritzel trägt, von denen das eine in das eine und das andere in das andere Segment eingreift, werden die Backen mit großer Kraft zusammengebracht."
});
