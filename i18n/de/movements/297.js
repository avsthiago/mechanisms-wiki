M507.tr(297, {
  title: "Hemmung mit Laternenrad",
  lede: "Dieses Hemmungsrad hat statt Zähnen runde Stifte, die aus seiner Fläche ragen. Ein schwingender Arm trägt zwei schräge Stangen, die abwechselnd einen Stift fangen. Bei jedem Schwung des Pendels rückt das Rad um den halben Abstand zwischen zwei Stiften weiter.",
  alt: "Eine runde Scheibe mit acht Stiften, die in einem Ring aus ihrer Fläche ragen. Über ihrer rechten Seite hängt ein Arm an einem Stift und reicht vor der Scheibe nach unten. Der Arm trägt zwei flache Stangen, die wie ein offenes, liegendes V stehen: Die obere Stange steigt nach rechts an, die untere fällt nach rechts ab. Ein Pendel hängt am selben Stift.",
  parts: {
    wheel: { name: "Stiftrad", note: "Ein Gewicht, das nicht gezeigt wird, will es ständig im Uhrzeigersinn drehen. Achte auf den roten Stift. Er gleitet an der oberen Stange hinunter, fällt auf die untere Stange, gleitet daran entlang und fällt ab." },
    pallets: { name: "Paletten", note: "Zwei flache Stangen, am Arm befestigt. Die obere Stange fängt einen Stift auf ihrer Oberseite. Die untere Stange fängt den Stift, nachdem er am Ende der oberen vorbeigerutscht ist." },
    arm: { name: "Arm", note: "Schwingt auf dem Stift oben und trägt die beiden Paletten. Er ist durchsichtig gezeigt, damit du die Stifte dahinter sehen kannst." },
    pend: { name: "Pendel", note: "Am Arm befestigt und schwingt mit ihm. Seine Länge bestimmt, wie schnell der Arm wippt." }
  },
  controls: { len: { label: "Pendellänge", presets: { "290": "Kurz", "330": "Mittel", "370": "Lang" } } },
  readouts: { beat: "Schläge", swing: "Ausschlag", rec: "Zurückgeschoben" },
  how: [
    "Das Gewicht will das Rad im Uhrzeigersinn drehen, deshalb bewegen sich die Stifte rechts nach unten. Ein Stift kommt auf die Oberseite der oberen Stange herunter und bleibt stehen. Das Rad kann sich nicht bewegen.",
    "Der Stift drückt auf die schräge Stange und schiebt sie nach rechts. Schwingt das Pendel in diese Richtung, gleitet der Stift die Stange hinunter und rutscht an ihrem unteren Ende ab. Er fällt ein kurzes Stück auf die untere Stange. Nun schiebt der Stift diese Stange nach links, und beim Zurückschwingen des Pendels gleitet er daran entlang und fällt vom Ende. Dann landet der nächste Stift auf der oberen Stange. Diese Stöße halten das Pendel in Gang. Am Ende jedes Schwungs schiebt die Stange den Stift ein wenig zurück, bevor sie ihn loslässt. Die Zahl bei Zurückgeschoben zeigt, wie weit.",
    "Das Pendel bestimmt das Tempo. Ein langes Pendel schwingt langsamer, deshalb liegen die Schläge weiter auseinander. Probiere Kurz aus, dann Lang, und zähle die Schläge."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown sagt nur, dass ein Arm die beiden Paletten trägt, deshalb ist ihre Arbeitsweise aus dem Bild abgeleitet. Sein Pfeil zeigt, dass sich das Rad in die andere Richtung dreht, aber bei den Stangen, wie sie gezeichnet sind, können die Stifte ein Pendel nur in Gang halten, wenn sich das Rad im Uhrzeigersinn dreht, deshalb tut es das hier. Das untere Ende der oberen Stange ist kürzer geschnitten als gezeichnet, weil ein Stift wie gezeichnet nicht ganz zwischen den beiden Stangen durchpasst. Das Pendel, die Rückplatte und die Größen sind erfunden. Der Arm ist vor den Stiften und durchsichtig gezeichnet, wo Brown ihn als gepunkteten Umriss zeigt. Das Gewicht, das das Rad dreht, fehlt, und sein Zug wird als gleichmäßig angenommen. Die Stifte gleiten ohne Reibung auf den Stangen, und nur das Pendel und das Rad werden ein wenig gebremst.",
  values: { " a min": " pro Minute" },
  text: "Eine Hemmung mit einem Laternenrad. Ein Arm, A, trägt die beiden Paletten, B und C."
});
