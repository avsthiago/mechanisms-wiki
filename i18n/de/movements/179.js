M507.tr(179, {
  title: "Umsteuerung für eine einzelne Maschine",
  lede: "Eine Maschinenwelle schiebt ihr Ventil über eine Stange mit gekerbtem Ende hin und her. Hebe die Stange ab, schieb das Ventil mit einem Handhebel und lass die Stange wieder fallen. Die Maschine läuft jetzt in die andere Richtung.",
  alt: "Eine Welle mit einer runden Scheibe darauf, außermittig, in einem Ring. Eine lange Stange läuft vom Ring nach links und endet in einer Kerbe, die auf einem Stift an einer gleitenden Ventilstange ruht. Ein senkrechter Handhebel links ist durch eine kurze Lasche mit der Ventilstange verbunden.",
  parts: {
    disc: { name: "Welle und Scheibe", note: "Eine runde Scheibe, außermittig gesetzt, ein Exzenter. Er sitzt lose auf der Welle. Ein kleiner Anschlag auf der Welle schiebt ihn herum, und die Scheibe kann eine halbe Umdrehung rutschen, wenn die Welle die Richtung wechselt." },
    rod: { name: "Exzenterstange", note: "Mit dem Ring um die Scheibe verbunden. Ihr fernes Ende hat eine Kerbe und ein Gelenk, damit dieses Ende vom Stift abgehoben werden kann." },
    valve: { name: "Ventilstange", note: "Gleitet hin und her und bewegt das Ventil der Maschine. Achte auf den roten Stift. Die Kerbe fällt auf ihn." },
    lever: { name: "Senkrechter Hebel", note: "Dreht sich unten auf einem Stift. Eine kurze Lasche verbindet ihn mit der Ventilstange. Wird der Hebel bewegt, gleitet die Ventilstange." }
  },
  controls: { r: { label: "Exzenterstange", options: { down: "Unten", up: "Oben" } } },
  readouts: { d: "Welle", v: "Ventil", r: "Stange" },
  how: [
    "Die Welle dreht die Scheibe, und der Ring um die Scheibe schiebt die lange Stange hin und her. Die Kerbe am Ende der Stange sitzt auf dem roten Stift, also bewegt sich die Ventilstange mit. Das Ventil lässt Dampf in die Maschine.",
    "Um die Maschine umzusteuern, heb die Stange an. Die Kerbe verlässt den Stift, und die Ventilstange ist frei. Der Handhebel schiebt sie jetzt auf die andere Seite. Die Welle dreht sich in die andere Richtung, und die lose Scheibe rutscht eine halbe Umdrehung auf ihr.",
    "Drück „Oben“ und achte darauf, wie der Hebel schwingt und die Welle die Richtung wechselt. Drück dann „Unten“. Die Kerbe wartet, bis sie über den Stift kommt, und fällt dann auf ihn. Probiere es noch einmal, um zurückzugehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Die Welle, der Sockel, das Lager, die Führung und das Gelenk in der Stange sind erfunden. Ebenso der Anschlag, der die lose Scheibe schiebt. Die Maße sind geschätzt, und die Scheibe ist mit einem kleinen Hub gezeigt. In der Zeichnung bleibt der Hebel stehen, während die Maschine läuft, hier aber schwankt er ein wenig mit der Ventilstange.",
  values: { "Down": "Unten", "Up": "Oben", "Waiting": "Wartet", "Rising": "Steigt", "Dropping": "Fällt" },
  text: "Umsteuerung für eine einzelne Maschine. Beim Anheben der Exzenterstange wird die Ventilspindel freigegeben. Die Maschine kann dann durch Bewegen des senkrechten Hebels umgesteuert werden, worauf die Exzenterstange wieder abgesenkt wird. Der Exzenter sitzt in diesem Fall lose auf der Welle und wird von einem Vorsprung auf der Welle mitgenommen, der gegen einen fast halbkreisförmigen Vorsprung an der Seite des Exzenters wirkt, was dem Exzenter erlaubt, sich beim Umsteuern der Ventile auf der Welle eine halbe Umdrehung zu drehen."
});
