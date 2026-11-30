M507.tr(482, {
  title: "Gasdruckregler",
  lede: "Der Druck im Gasnetz einer Stadt schwankt, und auch die Zahl der angezündeten Lampen ändert sich. Dieser Regler hält das Gas, das zu den Brennern strömt, trotzdem auf gleichem Druck. Eine schwimmende Glocke spürt den Druck und bewegt ein kleines Ventil.",
  alt: "Ein rundes, in der Mitte aufgeschnittenes Gehäuse mit gewölbtem Deckel. Darin taucht eine große, nach unten offene Glocke mit ihrem Rand in einen Ring aus Quecksilber. Eine Stange an der Glocke bewegt einen Hebel, an dessen anderem Ende ein kleines, becherförmiges Ventil über dem Ende des Einlassrohrs sitzt. Der eingekerbte Rand des Ventils taucht in einen eigenen Quecksilberring. Das Auslassrohr geht unten links ab.",
  parts: {
    bell: { name: "Glocke", note: "Ein großer, nach unten offener Becher. Das Gas auf dem Weg zu den Brennern füllt ihn und drückt gegen sein Dach. Sein Rand taucht in Quecksilber, also entweicht kein Gas an ihm vorbei." },
    valve: { name: "Ventil", note: "Ein kleiner, nach unten offener Becher über dem Ende des Einlassrohrs. Das Gas strömt durch Kerben in seinem Rand, knapp über dem Quecksilber. Wird das Ventil nach unten gedrückt, tauchen die Kerben ein und lassen weniger Gas durch." },
    lever: { name: "Hebel", note: "Wippt auf einem Ständer. Wenn die Glocke steigt, drückt er das Ventil nach unten." },
    mercury: { name: "Quecksilber", note: "Ein schweres, flüssiges Metall in zwei Ringen. Es dichtet die Ränder von Glocke und Ventil ab und lässt sie trotzdem auf und ab gehen." }
  },
  controls: { n: { label: "Brennende Brenner" } },
  readouts: { m: "Netz", o: "Brenner", v: "Ventil" },
  speed: { label: "Druckschwankungen im Netz", unit: " /min" },
  closed: "Kasten",
  how: [
    "Das Gas aus dem Netz steigt im rechten Rohr auf und strömt durch die Kerben des kleinen Ventils aus. Es füllt den Raum unter der großen Glocke und geht von dort durch das linke Rohr zu den Brennern. Das Gas unter der Glocke drückt gegen ihr Dach.",
    "Steigt der Druck, wird die Glocke nach oben gedrückt. Der Hebel drückt dann das Ventil nach unten, seine Kerben tauchen ins Quecksilber, und es kommt weniger Gas durch. Fällt der Druck, sinkt die Glocke, und das Ventil öffnet weiter. Die Glocke stellt sich dort ein, wo das Gas gerade ihr Gewicht trägt, also bleibt der Druck zu den Brennern fast gleich.",
    "Die Glocke ist viel größer als das Ventil, also gewinnt der Druck auf die Glocke. Achte darauf, wie der Netzdruck schwankt, während sich der Brennerdruck kaum ändert. Dann zünde 2 Brenner an, dann 12, und schau, wie weit das Ventil öffnet. Wähle Geschlossen, um den Regler so zu sehen, wie er von außen aussieht."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Kasten ist rund und in der Mitte aufgeschnitten, damit du hineinsehen kannst. Der Ständer für den Hebel, die Größen, das Gewicht der Glocke und die Drücke sind erfunden, und die Außenansicht des Ventils ist weggelassen. Das Quecksilber ist eben gezeichnet; in einem echten Regler drückt das Gas es in der Glocke und im Ventil etwas tiefer.",
  values: {},
  keep: ["kPa"],
  text: "Gasdruckregler (Patent von Powers), um die Gaszufuhr zu allen Brennern eines Gebäudes oder einer Wohnung auszugleichen, ungeachtet der Schwankungen des Drucks im Netz oder der Schwankungen, die durch das Zu- und Abdrehen des Gases für eine beliebige Zahl von Brennern entstehen. Das Reglerventil D, von dem eine eigene Außenansicht gegeben ist, ist über dem Einlassrohr E angeordnet und durch einen Hebel d mit einem umgekehrten Becher H verbunden, dessen untere Ränder, ebenso wie die des Ventils, in Rinnen mit Quecksilber tauchen. Um den Becher H entweicht kein Gas, aber im Ventil sind Kerben b, damit das Gas über die Oberfläche des Quecksilbers streichen kann. Mit steigendem Gasdruck wirkt er auf die Innenfläche des Bechers H, die größer ist als die des Ventils, und der Becher wird dadurch angehoben, wodurch das Ventil ins Quecksilber gesenkt wird, die Öffnung der Kerben b sich verengt und die durchgehende Gasmenge abnimmt. Wenn der Druck abnimmt, tritt die umgekehrte Wirkung ein. Der Auslass zu den Brennern ist bei F."
});
