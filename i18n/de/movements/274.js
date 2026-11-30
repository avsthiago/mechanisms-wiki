M507.tr(274, {
  title: "Regler mit gebogenen Führungsarmen",
  lede: "Zwei Kugeln drehen sich mit einer senkrechten Spindel. Kleine Räder tragen sie bei steigender Drehzahl an zwei gebogenen Armen nach oben und außen. Die Kurve ist so geformt, dass die Kugeln fast nur bei einer Drehzahl im Gleichgewicht sind. So hält der Regler die Maschine sehr nah an dieser Drehzahl.",
  alt: "Eine senkrechte Spindel mit einem Querbalken an der Spitze. Zwei gebogene Arme hängen von den Enden des Balkens herab und schwingen nach unten und innen zu einem Block auf der Spindel, wie der Umriss eines Herzens. Auf jedem Arm sitzt nahe dem unteren Ende ein kleines Rad. Jedes Rad trägt eine Kugel an einem kurzen Arm und eine lange Stange hinab zu einer Muffe auf der Spindel. Ein Ring unter der Muffe bewegt einen Hebel auf einem Pfosten.",
  parts: {
    drive: { name: "Spindel und gebogene Arme", note: "Die Maschine dreht die Spindel. Der Balken oben und die beiden gebogenen Arme sind daran befestigt und drehen sich mit." },
    wheels: { name: "Räder", note: "Kleine Räder, die auf der Oberkante der gebogenen Arme rollen. Die dunkle Speiche zeigt, dass sie rollen." },
    balls: { name: "Kugeln", note: "Jede Kugel hängt an einem kurzen Arm an einem Rad. Sieh zu, wie sie die Kurve hinaufklettern, wenn die Drehzahl steigt." },
    rods: { name: "Stangen und Muffe", note: "Die langen Stangen verbinden die Räder mit einer Muffe, die auf der Spindel gleitet. Klettern die Räder, wird die Muffe nach oben gezogen." },
    lever: { name: "Ring und Hebel", note: "Der Ring sitzt unter der Muffe und dreht sich nicht mit. Er hebt den Hebel, der zum Dampfventil führen würde." }
  },
  speed: { label: "Drehzahl der Maschine", unit: " U/min" },
  readouts: { out: "Kugeln außen", lift: "Muffe oben" },
  how: [
    "Die Maschine dreht die Spindel, und die Kugeln drehen sich mit. Drehende Dinge wollen nach außen fliegen. Hier kann sich jede Kugel nur bewegen, indem ihr Rad an einem gebogenen Arm entlangrollt. Um weiter nach außen zu kommen, muss sie auch noch hinaufklettern.",
    "Die Arme sind wie eine Schale gebogen, das nennt man Parabel. Nach außen wird sie steiler. Diese Steilheit wächst genauso schnell wie die Kraft nach außen. Deshalb sind die Kugeln bei einer Drehzahl an jeder Stelle der Kurve im Gleichgewicht. Etwas schneller, und sie klettern ganz hinauf. Etwas langsamer, und sie rollen ganz hinunter. Die Stangen ziehen die Muffe mit nach oben, und der Hebel schließt das Dampfventil.",
    "Das Modell öffnet bei der Drehzahl, bei der die Kugeln ruhen. Schiebe den Regler für die Drehzahl um einen Schritt nach oben und sieh zu, wie sie nach außen kriechen. Dann noch einen Schritt. Dann geh ein paar Schritte zurück. Eine winzige Änderung der Drehzahl bewegt die Muffe über ihren ganzen Weg."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Boden, das Lager, der Ring unter der Muffe, der Hebel und sein Pfosten sind erfunden. Das Gewicht der Kugeln und der Muffe, die Kurve und die Reibung, die die Kugeln bremst, sind so gewählt, dass die Kugeln bei der Anfangsdrehzahl dort ruhen, wo Brown sie gezeichnet hat. Anschläge halten die Räder davon ab, von der Kurve zu laufen. Durch das Gewicht der Muffe steigt die Gleichgewichtsdrehzahl etwas an, wenn die Kugeln nach außen gehen. Sie liegt also nahe an einer Drehzahl, aber nicht genau.",
  values: {},
  text: "Ein Maschinenregler. Das Steigen und Fallen der Kugeln, K, wird von den parabelförmig gebogenen Armen, B, geführt, auf denen die Reibungsminderungsräder, L, laufen. Die Stangen, F, die die Räder, L, mit der Muffe verbinden, bewegen diese auf der Spindel, C, D, auf und ab."
});
