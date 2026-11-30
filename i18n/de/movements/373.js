M507.tr(373, {
  title: "Roberts' Reibungsversuch",
  lede: "Ein beladener Wagen steht oben auf einem großen drehenden Rad und ist an eine Federwaage mit Zifferblatt gebunden. Das Zifferblatt zeigt, wie stark das Rad den Wagen mitzieht. Es beweist, dass der Zug von der Last abhängt, nicht von der Geschwindigkeit.",
  alt: "Ein großes Speichenrad auf einem Holzgestell, von einem Riemen auf einer kleineren Rolle davor gedreht. Ein kleiner vierrädriger Wagen voller Holzscheite ruht oben auf dem großen Rad. Eine Stange vom Wagen führt zu einem runden Zifferblatt mit Zeiger, das auf einem Brett an einem senkrechten Pfosten steht.",
  parts: {
    wheel: { name: "Großes Rad", note: "Es dreht sich unter dem Wagen wie eine fahrende Straße. Seine Oberseite bewegt sich nach links." },
    drive: { name: "Riemen und Rollen", note: "Die kleine Rolle dreht über den Riemen die große Rolle. Die große Rolle ist am großen Rad befestigt." },
    wagon: { name: "Wagen", note: "Er bleibt an Ort und Stelle, während sich seine Räder auf dem großen Rad drehen. Je schneller das große Rad, desto schneller drehen sie sich." },
    load: { name: "Last", note: "Holzscheite, im Wagen gestapelt. Eine schwere Last drückt die Räder des Wagens stärker auf ihre Achsen und auf das große Rad." },
    rod: { name: "Stange", note: "Hält den Wagen zurück. Sie zieht an einer Schnur im Zifferblatt." },
    dial: { name: "Federzifferblatt", note: "Eine Spiralfeder darin spannt sich, wenn die Stange zieht. Achte auf den roten Zeiger, um den Zug abzulesen." }
  },
  controls: { load: { label: "Last im Wagen", options: { light: "Leicht", heavy: "Schwer" } } },
  speed: { label: "Großes Rad" },
  readouts: { v: "Randgeschwindigkeit", f: "Federzug" },
  how: [
    "Der Riemen dreht das große Rad, und seine Oberseite läuft unter den Rädern des Wagens. Die Räder des Wagens drehen sich, aber der Wagen kommt nirgendwohin. Die Stange hält ihn zurück.",
    "Räder rollen nie ganz ohne Widerstand. Ihre Achsen reiben, und ihre Felgen werden etwas gequetscht. Also zieht das große Rad den Wagen nach links. Die Stange zieht gegen eine Feder im Zifferblatt zurück, und der Zeiger zeigt, wie stark.",
    "Mach das große Rad schneller oder langsamer, und schau auf den Zeiger. Er bleibt, wo er ist. Wechsle nun zu einer schweren Last. Der Zeiger schwingt sofort herum, denn der Zug wächst mit dem Gewicht, nicht mit der Geschwindigkeit."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung und Beschreibung nachgebaut. Die kleine Antriebsrolle mit ihrer Kurbel, die Schnur im Zifferblatt, die Größen und wie stark das Rad den Wagen zieht, sind erfunden. Brown zeichnet eine Schraube durch den Pfosten hinter dem Zifferblatt, sie ist weggelassen. Die schrägen Beine des Gestells sind senkrecht gezeichnet.",
  keep: ["Roberts"],
  values: {},
  text: "Roberts' Vorrichtung zum Beweis, dass die Reibung eines Wagenrades nicht mit der Geschwindigkeit wächst, sondern nur mit der Last. Ein beladener Wagen wird auf der Fläche eines großen Rades getragen und mit einem Anzeiger aus einer Spiralfeder verbunden, der die Kraft zeigt, die nötig ist, um den Wagen festzuhalten, wenn das große Rad in Bewegung gesetzt wird. Es zeigte sich, dass ein Unterschied der Geschwindigkeit keine Veränderung des Anzeigers bewirkte, ein Unterschied des Gewichts aber sofort."
});
