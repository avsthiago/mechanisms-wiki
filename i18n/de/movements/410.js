M507.tr(410, {
  title: "Halbierungslehre",
  lede: "Zwei Backen liegen an den zwei Seiten eines Bretts an, eine auf jeder Seite. Eine scharfe Spitze dazwischen bleibt immer genau in der Mitte. Schiebst du die Lehre am Brett entlang, ritzt die Spitze eine Linie in die Mitte.",
  alt: "Ein Holzbrett liegt flach, mit einer langen Querstange darüber. Ein Block steht an jeder Seite des Bretts, und die Stange geht durch beide. Zwei kurze flache Arme führen von den Blöcken zu einer scharfen Spitze auf dem Brett zwischen ihnen.",
  parts: {
    bar: { name: "Querstange", note: "Eine lange vierkantige Stange, die quer über dem Brett liegt. Der linke Block ist an ihr befestigt. Der rechte Block gleitet an ihr entlang." },
    cheek: { name: "Zwei Backen", note: "Sie drücken gegen die zwei Seiten des Bretts. Die rechte hat oben eine Schraube, um sie festzustellen." },
    arms: { name: "Zwei kurze Arme", note: "Beide sind gleich lang. Jeder dreht sich auf einem Stift in einem Block, und beide treffen sich an der Anreißspitze." },
    point: { name: "Anreißspitze", note: "Eine scharfe Spitze, wo sich die Arme treffen. Achte auf sie. Sie bleibt in der Mitte zwischen den Blöcken und ritzt die rote Linie." }
  },
  controls: { board: { label: "Brett", options: { wide: "Breit", narrow: "Schmal", taper: "Spitz zulaufend" } } },
  readouts: { w: "Breite des Bretts", l: "Linker Abstand", r: "Rechter Abstand" },
  speed: { label: "Geschwindigkeit", unit: " Zyklen/min" },
  how: [
    "Achte auf die zwei kurzen Arme. Sie sind gleich lang, und jeder dreht sich auf einem Stift in einem der Blöcke. Sie treffen sich an der scharfen Spitze.",
    "Zwei gleiche Arme, die in einem Punkt verbunden sind, bilden immer ein Dreieck mit zwei gleichen Seiten. Der Punkt muss also in der Mitte zwischen den zwei Stiften sitzen. Es ist egal, wie weit die Blöcke auseinander sind. Gleitet der rechte Block hinaus, öffnen sich die Arme, und der Punkt wandert mit, um in der Mitte zu bleiben.",
    "Probiere das breite Brett aus, dann das schmale. Der Punkt ist beide Male in der Mitte. Probiere dann das spitz zulaufende Brett aus. Der Block gleitet nach innen, während das Brett schmaler wird, und die gezeichnete Linie läuft schräg."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Das Brett ist flach und lang, mit geraden Enden statt abgerissenen. Die Blöcke sind dort ausgeschnitten, wo die Arme eintreten, und die Arme sind schlichte Stäbe. Beim spitz zulaufenden Brett darf sich der rechte Block drehen, damit seine Fläche flach auf der schrägen Kante liegt, wie Brown sagt. Die Größen sind erfunden.",
  text: "Halbierungslehre. Von zwei parallelen Backen auf der Querstange ist die eine fest und die andere verstellbar und wird von einer Flügelschraube gehalten. In jeder Backe ist eine von zwei kurzen Stangen gleicher Länge gelagert, die durch einen Drehzapfen verbunden sind und eine scharfe Spitze zum Anreißen haben. Diese Spitze steht immer in der Mitte zwischen den Backen, wie weit sie auch auseinander sein mögen, so dass jeder Körper mit parallelen Seiten, auf den die Backen eingestellt sind, von einem Ende zum anderen halbiert werden kann, indem man die Lehre an ihm entlangzieht. Körper ohne parallele Seiten können auf gleiche Weise halbiert werden, indem man eine Backe lose lässt, sie aber in Berührung mit dem Körper hält."
});
