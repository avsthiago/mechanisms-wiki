M507.tr(241, {
  title: "Antrieb mit einem Zahn",
  lede: "Ein kleines Rad mit einem einzigen Hakenzahn dreht sich ständig. Bei jeder Umdrehung greift sein Zahn das große Rad und schiebt es um einen Zahn weiter. Ein gebogener Federarm hindert das große Rad dann am Zurückrutschen.",
  alt: "Ein großes Rad mit schrägen Sägezähnen dreht sich auf einer Welle in der Mitte. Unten links davon dreht sich dahinter ein kleines rundes Rad mit einem roten Hakenzahn, der in eine Lücke zwischen den Zähnen greift. Oben links ruht ein gebogener grüner Arm auf einem Stift mit seiner Spitze in einer anderen Lücke.",
  parts: {
    drive: { name: "Rad mit einem Zahn", note: "Ein kleines rundes Rad, das sich ständig dreht. Es trägt einen einzigen Hakenzahn. Achte darauf, wie der rote Zahn bei jeder Umdrehung in eine Lücke des großen Rads greift." },
    driven: { name: "Großes Rad", note: "Ein Rad mit schrägen Sägezähnen. Bei jedem Stoß rückt es um einen Zahn weiter und steht dann still. Der dunkle Streifen zeigt, wie weit es sich gedreht hat." },
    spring: { name: "Federarm", note: "Ein gebogener Arm auf einem Stift, der auf die Zähne gedrückt wird. Seine Spitze gleitet über jeden schrägen Zahn hinauf und fällt in die nächste Lücke. So kann das große Rad nicht zurückdrehen." }
  },
  controls: { n: { label: "Zähne am kleinen Rad", options: { "1": "1", "2": "2", "3": "3" } } },
  readouts: { in: "Kleines Rad", out: "Großes Rad" },
  how: [
    "Das kleine Rad dreht sich ständig. Bei jeder Umdrehung schwingt sein Hakenzahn in eine Lücke zwischen zwei Zähnen des großen Rads. Er drückt auf die steile Seite eines Zahns und schiebt das große Rad weiter. Dann schwingt er wieder aus der Lücke heraus.",
    "Im Rest der Umdrehung schiebt nichts das große Rad, also steht es still. Der Federarm hält es dort fest. Während sich das Rad bewegt, gleitet die Spitze des Arms einen schrägen Zahn hinauf und fällt in die nächste Lücke. Nun steht die steile Seite eines Zahns vor der Spitze, und das Rad kann nicht zurück.",
    "Jeder Zahn am kleinen Rad rückt das große Rad um einen Zahn weiter. Probiere 1 Zahn aus und zähle die Schritte in einer Umdrehung des kleinen Rads. Probiere dann 3 aus und zähle noch einmal."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Platte und der Sockel hinter den Rädern, die Stifte und die Dicke der Teile sind erfunden. Die Größen, die Zahl der Zähne und die Formen des Hakenzahns und des Federarms sind von der Zeichnung übernommen. Brown sagt nicht, was das kleine Rad dreht, deshalb dreht es sich hier einfach. Der Federarm ist als steifer Arm gebaut, der auf seinem Stift schwingt und auf den Zähnen ruht. Eine echte Feder würde sich biegen. Die Wahl von 2 oder 3 Zähnen am kleinen Rad kam zum Vergleichen dazu.",
  values: { " turns": " Umdrehungen", " tooth": " Zahn", " teeth": " Zähne" },
  text: "Eine ruckweise Kreisbewegung wird dem Rad A durch die stetige Kreisbewegung des kleineren Rads mit einem Zahn mitgeteilt."
});
