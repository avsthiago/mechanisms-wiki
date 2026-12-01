M507.tr(226, {
  title: "Beschleunigen mit gleichen Kegelrädern",
  lede: "Sechs Kegelräder, alle gleich groß, lassen ein Zahnrad schneller drehen als die Welle, die es antreibt. Ein Rahmen trägt ein Zahnrad um die angetriebene Welle herum, und dieses Zahnrad dreht sich dabei auf seinem eigenen Zapfen. Die beiden Bewegungen addieren sich.",
  alt: "Eine waagerechte Welle mit einer aufrechten Welle darüber. Das Kegelrad der aufrechten Welle treibt zwei Kegelräder auf der langen Welle an. Links trägt ein rechteckiger Rahmen auf der langen Welle ein Kegelrad auf einem Zapfen, das in je ein Kegelrad auf seinen beiden Seiten greift.",
  parts: {
    top: { name: "Antriebswelle", note: "Die aufrechte Welle mit einem Handrad. Ihr Zahnrad treibt zwei Zahnräder unter ihr an, eines auf jeder Seite, sodass sich diese beiden in entgegengesetzte Richtungen drehen." },
    main: { name: "Angetriebene Welle", note: "Die lange waagerechte Welle, von der aufrechten angetrieben. Das rechte Zahnrad unter der Antriebswelle sitzt fest auf ihr und dreht sich daher so schnell wie die Antriebswelle." },
    hollow: { name: "Hohlwelle", note: "Ein Rohr, das sich in der Gegenrichtung lose um die angetriebene Welle dreht. Es hat an jedem Ende ein Zahnrad." },
    frame: { name: "Rahmen", note: "Er ist mit dem Stift, auf dem sich das mittlere Zahnrad dreht, an der angetriebenen Welle befestigt. Er trägt das mittlere Zahnrad um die Welle herum." },
    middle: { name: "Mittleres Zahnrad", note: "Es dreht sich auf einem Zapfen im Rahmen. Der Rahmen trägt es herum, und das Zahnrad der Hohlwelle dreht es gleichzeitig um seinen Zapfen." },
    end: { name: "Endzahnrad", note: "Es dreht sich lose auf der angetriebenen Welle und wird vom mittleren Zahnrad angetrieben. Zähle seine Umdrehungen an der roten Markierung am Ende seines Rohrs." }
  },
  controls: { hollow: { label: "Hohlwelle", options: { in: "Eingebaut", out: "Heraus, mittleres Rad festgehalten" } } },
  readouts: { top: "Antrieb", main: "Abtrieb", end: "Ende" },
  how: [
    "Dreh die Antriebswelle. Ihr Zahnrad treibt zwei Zahnräder auf der angetriebenen Welle an, eines auf jeder Seite, sodass sie sich in entgegengesetzte Richtungen drehen. Das rechte sitzt fest auf der angetriebenen Welle. Das linke sitzt auf einer Hohlwelle, die sich lose um die angetriebene Welle dreht.",
    "Der Rahmen sitzt fest auf der angetriebenen Welle und nimmt das mittlere Zahnrad mit herum. Das allein würde das Endzahnrad bei jeder Umdrehung der Antriebswelle einmal herumführen. Aber die Hohlwelle dreht sich in die Gegenrichtung, darum dreht ihr Zahnrad auch das mittlere Zahnrad auf seinem Zapfen. Diese Drehung bringt das Endzahnrad noch zweimal herum.",
    "So macht das Endzahnrad drei Umdrehungen für jede Umdrehung der Antriebswelle. Nimm die Hohlwelle heraus und halte das mittlere Zahnrad fest, dann geht das Endzahnrad nur mit dem Rahmen herum. Probiere beides aus und vergleiche die Anzeigen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown sagt, das Endzahnrad drehe sich zweimal bei jeder Umdrehung der Antriebswelle. Verfolgt man die Zahnräder durch, ergeben sich drei Umdrehungen: eine mit dem Rahmen und zwei durch die Drehung des mittleren Zahnrads. Es dreht sich also doppelt so schnell wie der Rahmen, der es trägt, und dreimal so schnell wie die Wellen. Die Lager, der Ständer, der Stift durch die angetriebene Welle, das Handrad und die Zähnezahlen sind erfunden.",
  values: {},
  text: "Diese Bewegung ist dazu bestimmt, die Geschwindigkeit mit Zahnrädern gleichen Durchmessers und gleicher Zähnezahl zu verdoppeln, ein Ergebnis, das einst allgemein für unmöglich gehalten wurde. Es werden sechs Kegelräder verwendet. Das Zahnrad auf der Welle B greift in zwei andere, das eine auf der Welle F und das andere auf derselben Hohlwelle mit C, die sich lose auf F dreht. Das Zahnrad D wird vom Rahmen A getragen, der fest auf der Welle F sitzt, dadurch gedreht wird und daher D mit herumnimmt. E sitzt lose auf der Welle F und greift in D. Nun nehme man an, die beiden Zahnräder auf der Hohlwelle C wären entfernt und D könnte sich nicht um seine Achse drehen. Eine Umdrehung des Zahnrads auf B würde dann auch dem Rahmen A eine Umdrehung geben, und da dieser Rahmen das Zahnrad D trägt, das in E greift, würde E eine Umdrehung erhalten. Wären aber die Zahnräder auf der Hohlwelle C wieder angebracht, so erhielte D während der einen Umdrehung von B auch eine Umdrehung um seine Achse und würde so zwei Umdrehungen von E erzeugen."
});
