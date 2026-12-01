M507.tr(138, {
  title: "Kurvenscheibe unter einer Stange",
  lede: "Eine flache Platte mit drei Spitzen dreht sich um ihre Mitte. Eine aufrechte Stange liegt auf ihrer Kante und gleitet in zwei Führungen auf und ab. Die Stange steigt über jede Spitze und sinkt in jede Mulde, eine Umdrehung gibt also drei Hübe.",
  alt: "Eine flache Platte mit drei spitzen Nasen und gebogenen Mulden dazwischen dreht sich in einer blassen runden Scheibe. Eine aufrechte Stange mit spitzem Fuß liegt auf ihrer oberen Kante. Zwei kleine Führungsblöcke auf einem Pfosten halten die Stange aufrecht.",
  parts: {
    cam: { name: "Dreispitz-Kurvenscheibe", note: "Eine flache Platte mit drei Spitzen und einer Mulde zwischen je zwei. Ihre Kante ist das Einzige, was die Stange berührt." },
    rod: { name: "Stange", note: "Sie liegt durch ihr eigenes Gewicht auf der Scheibe. Zwei Führungen halten sie aufrecht, sie kann also nur auf und ab gleiten." },
    mark: { name: "Markierring", note: "Ein Ring an der Stange. Achte auf ihn: Er geht bei jeder Umdrehung der Scheibe dreimal auf und ab." }
  },
  controls: { lift: { label: "Höhe der Spitzen", options: { "30": "Niedrig", "55": "Wie gezeichnet", "80": "Hoch" } } },
  readouts: { lift: "Hub der Stange", vel: "Tempo der Stange" },
  how: [
    "Achte auf den spitzen Fuß der Stange. Am Anfang sitzt er in einer Mulde, wo die Kante der Scheibe der Mitte am nächsten ist. Dreht sich die Scheibe, schwingt die Kante zu einer Spitze hinaus und schiebt die Stange nach oben.",
    "Geht die Spitze unter der Stange durch, ist die Stange am höchsten. Dann fällt die Kante wieder ab, und die Stange sinkt. Der Anstieg ist nahe den Spitzen schnell und an den Mulden langsam, die Stange bewegt sich also mit wechselndem Tempo. Oben und unten bleibt sie einen Augenblick stehen.",
    "Dreh die Scheibe einmal ganz herum und zähle die Hübe: drei, einer für jede Spitze. Probiere Niedrig, Wie gezeichnet und Hoch aus und achte auf den Hub."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Maße, die Kurve der Kante, der spitze Fuß, die zwei Führungen, der Pfosten, die Rückplatte und der Sockel sind erfunden. Brown zeichnet die Spitzen gleichmäßig verteilt, und so sind sie auch hier. Die blasse Scheibe dreht sich mit der Kurvenscheibe. Brown sagt nicht, was die Stange unten hält, sie wird nur von ihrem Gewicht gehalten. Die Höhe der Stange wird genau aus der Kante der Scheibe berechnet. Die Wahl der Spitzenhöhe wurde zum Vergleich ergänzt.",
  text: "Wird die Kurvenscheibe unten gedreht, erhält die darauf ruhende Stange eine veränderliche wechselnde geradlinige Bewegung."
});
