M507.tr(244, {
  title: "Reibungsdynamometer",
  lede: "Ein Dynamometer misst, wie viel Leistung eine Maschine abgibt. Ein Rad auf der Welle der Maschine dreht sich in einer Klemme. Die Klemme sitzt an einem langen Hebel, und am Hebelende hängen Gewichte. Die Gewichte, die den Hebel waagerecht halten, zeigen dir, wie stark das Rad zieht.",
  alt: "Ein Rad auf einer Welle dreht sich in einem Gehäuse, das an einem langen waagerechten Hebel hängt. Drei Bolzen stehen oben auf dem Hebel. Zwei kleine Klötze sitzen über und unter dem Hebel nahe seinem rechten Ende. Am rechten Ende des Hebels hängt an Seilen eine Schale mit Gewichten.",
  parts: {
    pulley: { name: "Scheibe", note: "Auf der Welle der geprüften Maschine befestigt. Sie dreht sich ständig. Achte auf den roten Streifen." },
    blocks: { name: "Klemmbacken", note: "Ein Gehäuse um die Scheibe. Die Bolzen drücken es zusammen, sodass es an der Scheibe reibt und versucht, mitzudrehen." },
    lever: { name: "Hebel", note: "Eine lange Stange, am Gehäuse befestigt. Die Scheibe zieht sie mit herum, und die Gewichte ziehen sie zurück." },
    scale: { name: "Schale und Gewichte", note: "Hängt am Ende des Hebels. Leg Gewichte auf, bis der Hebel zwischen den beiden Anschlägen waagerecht schwebt." }
  },
  controls: { w: { label: "Gewichte in der Schale", presets: { 3: "Zu leicht", 5: "Im Gleichgewicht", 7: "Zu schwer" } } },
  speed: { label: "Drehzahl der Scheibe", unit: "U/min" },
  readouts: { l: "Hebel", p: "Leistung" },
  how: [
    "Die Scheibe dreht sich im Gehäuse und reibt daran. Die Reibung zieht das Gehäuse und damit den Hebel in die Richtung, in die sich die Scheibe dreht. Die Gewichte in der Schale ziehen den Hebel in die andere Richtung.",
    "Sind die Gewichte zu leicht, gewinnt die Reibung, und der Hebel steigt, bis er am oberen Anschlag liegt. Sind sie zu schwer, sinkt der Hebel auf den unteren Anschlag. Passen sie genau, schwebt der Hebel waagerecht zwischen den Anschlägen. Dann sagen dir die Gewichte, wie stark die Reibung zieht. Multipliziere das mit der Drehzahl der Scheibe, und du hast die Leistung.",
    "Probiere Zu leicht, dann Im Gleichgewicht, dann Zu schwer, und beobachte den Hebel. Ändere dann bei waagerechtem Hebel die Drehzahl der Scheibe und sieh zu, wie sich die Leistung ändert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet die Scheibe, das Gehäuse, den Hebel, die beiden Anschläge und die Schale. Die Wand, an der alles hängt, die Bolzen, die Zahl der Gewichte und die Länge des Hebels sind erfunden. Die Bolzen sind so eingestellt, dass eine feste Zahl von Gewichten die Reibung ausgleicht. Der Hebel neigt sich nur ein wenig, so weit die Anschläge es erlauben. Die Leistung wird berechnet als Gewicht mal Hebellänge mal Drehzahl.",
  values: { "Level": "Waagerecht", "Up": "Oben", "Down": "Unten" },
  text: "Ein Dynamometer, oder Instrument, mit dem man die nutzbare Wirkung misst, die eine Antriebskraft abgibt. Es wird so benutzt: A ist eine glatt abgedrehte Scheibe, möglichst nahe an der Antriebskraft auf einer Welle befestigt. An dieser Scheibe sind zwei Holzklötze angebracht, oder ein Holzklotz und eine Reihe von Bändern, die an einem Band oder einer Kette befestigt sind, wie in der Zeichnung, anstelle eines gewöhnlichen Klotzes. Die Klötze, oder der Klotz und die Bänder, sind so angeordnet, dass sie mittels der Schrauben und Muttern oben auf dem Hebel D auf die Scheibe beißen oder drücken können. Um die Leistung abzuschätzen, die durch die Welle übertragen wird, braucht man nur die Reibung der Trommel A in Bewegung und die Zahl ihrer Umdrehungen zu ermitteln. Am Ende des Hebels D hängt eine Schale B, in die Gewichte gelegt werden. Die beiden Anschläge C, C' halten den Hebel möglichst waagerecht. Nun sei die Welle in Bewegung; die Schrauben werden angezogen und Gewichte in B gelegt, bis der Hebel bei der verlangten Umdrehungszahl die in der Zeichnung gezeigte Stellung einnimmt. Dann ist die nutzbare Wirkung gleich dem Produkt aus den Gewichten und der Geschwindigkeit, mit der sich der Aufhängepunkt der Gewichte drehen würde, wenn der Hebel an der Welle befestigt wäre."
});
