M507.tr(309, {
  title: "Mudges Schwerkrafthemmung",
  lede: "Ein Gewicht will das Zahnrad drehen. Zwei beschwerte Arme, Paletten genannt, halten es abwechselnd an. Das Rad hebt jeden Arm ein Stück, und der Arm schiebt dann beim Zurückfallen mit seinem eigenen Gewicht das Pendel. Das Rad berührt das Pendel nie, darum ist jeder Stoß gleich.",
  alt: "Ein Rad mit dreißig spitzen Zähnen. Darüber neigen sich zwei Arme nach links und rechts nach unten, von zwei nebeneinander sitzenden Stiften aus, wie ein Dach über dem Rad. Jeder Arm trägt ein Kugelgewicht auf einem kurzen Stiel und hat unten einen kleinen Klotz mit Kerbe, der auf den Zähnen ruht. Von jedem Stift hängt ein langer, dünner Schwanz quer über das Rad bis zu einem Stift nahe am unteren Rand. Ein Pendel hängt in der Mitte hinunter, mit einer kurzen Stange quer zwischen den beiden Schwanzstiften.",
  parts: {
    wheel: { name: "Hemmungsrad", note: "Ein Gewicht, das nicht gezeigt wird, will es immer im Uhrzeigersinn drehen. Seine Zähne heben die Paletten und werden dann von ihnen angehalten. Achte auf den roten Zahn." },
    pallets: { name: "Paletten", note: "Zwei Arme, jeder dreht sich auf seinem eigenen Stift. Unter jedem Arm ist eine Schräge, die in einem Haken endet. Von jedem hängt ein langer Schwanz hinunter zu einem Stift neben dem Pendel." },
    weights: { name: "Gewichte", note: "Eine Kugel an jedem Palettenarm. Ihr Gewicht zieht den Arm zum Rad hinunter, und das ist es, was das Pendel schiebt." },
    pend: { name: "Pendel", note: "Es schwingt zwischen den beiden Schwanzstiften. Es hebt jede Palette von ihrem Zahn ab und wird vom Gewicht der Palette zurückgeschoben." }
  },
  controls: { drive: { label: "Zug des Gewichts am Rad", presets: { "0.5": "Schwach", "1": "Mittel", "2": "Stark" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag", jump: "Schrittzeit" },
  how: [
    "Jede Palette ist ein Arm mit einem Kugelgewicht, der sich oben auf einem eigenen Stift dreht. Unter dem Arm ist eine schräge Fläche, die in einem kleinen Haken endet. Ein Zahn des Rads gleitet an der Schräge entlang und hebt den Arm. Dann läuft der Zahn gegen den Haken, und das Rad bleibt stehen.",
    "Von jeder Palette hängt ein langer Schwanz hinunter zu einem Stift neben dem Pendel. Das Pendel schwingt hinaus, trifft den Stift und hebt den Arm noch ein Stück höher. Der Haken kommt vom Zahn frei. Das Rad springt weiter und hebt den anderen Arm. Dann schwingt das Pendel zurück, und der erste Arm fällt mit ihm. Kein Zahn hält ihn jetzt oben, darum fällt er weiter, als er getragen wurde. Dieser zusätzliche Fall ist der Stoß, der das Pendel in Schwung hält.",
    "Der Stoß kommt vom Gewicht der Palette, nicht vom Rad. Probiere Schwach aus, dann Stark. Das Rad springt schneller, aber das Pendel schwingt genauso weit wie vorher. Eine solche Uhr geht genau, auch wenn sich der Zug an ihrem Rad ändert."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeichnet das Pendel nicht, darum sind die Stange, der Balken quer daran, der die beiden Schwanzstifte trifft, und das Pendelgewicht erfunden. Die Schwänze hängen enger beieinander als gezeichnet. Die genaue Form der Schrägen und Haken, die Rückplatte, die Ruhestifte, der Sockel und alle Maße sind erfunden. Das Gewicht, das das Rad dreht, fehlt. In diesem Modell reibt nichts. Nur die Luft bremst das Pendel und das Rad.",
  values: { " a min": " pro Minute" },
  text: "Mudges Schwerkrafthemmung. Die Paletten, A, B, sitzen nicht auf einer Achse, sondern auf zweien, wie bei C gezeigt. Das Pendel spielt zwischen den Gabelstiften, P, Q, und hebt so bei jeder Schwingung eine der beschwerten Paletten aus dem Rad. Kehrt das Pendel zurück, fällt die Palette mit ihm, und das Gewicht der Palette gibt den Impuls."
});
