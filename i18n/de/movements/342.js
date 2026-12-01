M507.tr(342, {
  title: "Atmosphärische Balanciermaschine",
  lede: "Eine alte Pumpmaschine, die mit einem Vakuum arbeitet. Dampf füllt den Zylinder, dann macht ein Sprühstrahl kaltes Wasser ihn wieder zu Wasser und lässt fast nichts zurück. Die Luft draußen drückt den Kolben nach unten, und der Balken hebt am anderen Ende die schwere Pumpenstange.",
  alt: "Ein langer Holzbalken wippt auf einem Drehpunkt oben auf einer Mauer. Am linken Ende hängt unter dem Balken ein gebogener, geschlitzter Eisenkopf, gehalten von zwei gekreuzten Streben von einem Pfosten über dem Drehpunkt. Das rechte Ende hat einen schlichteren, gebogenen Kopf. Eine Kette hängt vom linken Kopf zu einem Kolben in einem oben offenen Zylinder. Eine Kette hängt vom rechten Kopf zu einer schweren Pumpenstange, die in eine Pumpe hinabgeht.",
  parts: {
    beam: { name: "Balken und Bogenköpfe", note: "Ein langer Balken, der auf einem Drehpunkt auf der Mauer wippt. Die gebogenen Kanten der Köpfe an seinen Enden sind Teile eines Kreises um den Drehpunkt. Zwei gekreuzte Streben und ein Pfosten über dem Drehpunkt halten den linken Kopf steif." },
    chains: { name: "Ketten", note: "Jede Kette ist oben an einem Bogenkopf befestigt und liegt an seiner Kurve an. Achte darauf, wie das rote Glied auf der Kurve auf- und abrollt." },
    piston: { name: "Kolben", note: "Gleitet im Zylinder, der oben offen ist. Die Luft darüber drückt ständig auf ihn." },
    pump: { name: "Pumpenstange und Gewicht", note: "Eine schwere Stange, die unten im Bergwerk die Pumpe betreibt. Ihr Gewicht zieht den Kolben wieder nach oben." },
    steam: { name: "Dampf", note: "Füllt den Zylinder unter dem Kolben. Er ist blass, wenn nur noch wenig davon übrig ist." }
  },
  controls: { spray: { label: "Kaltwasserstrahl", options: { on: "An", off: "Aus" } } },
  readouts: { ph: "Phase", p: "Unter dem Kolben", n: "Hübe" },
  speed: { label: "Tempo", unit: " Hübe/min" },
  closed: "Zylinder",
  how: [
    "Zuerst wird Dampf mit ungefähr demselben Druck wie die Luft unter den Kolben gelassen. Nun drückt die Luft von oben auf den Kolben und der Dampf von unten, sodass sich beides aufhebt. Die schwere Pumpenstange sinkt und zieht den Kolben nach oben.",
    "Dann wird ein Strahl kaltes Wasser in den Zylinder gespritzt. Der Dampf wird wieder zu ein paar Tropfen Wasser, und unter dem Kolben bleibt fast nichts übrig. Die Luft darüber drückt weiter nach unten, also schiebt sie den Kolben kräftig hinab. Der Balken wippt und hebt die schwere Pumpenstange, und die Pumpe holt Wasser aus dem Bergwerk herauf.",
    "Die gebogenen Köpfe halten beide Ketten gerade nach unten hängend, sodass die Stangen gerade auf und ab gehen. Achte auf die Anzeige unter dem Kolben. Schalte dann den Kaltwasserstrahl aus und sieh, was geschieht. Wähle Geschlossen, um den Zylinder und die Pumpe so zu sehen, wie sie von außen aussehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt nur das Zylinderende des Balkens mit seinem geschlitzten Kopf, dem Pfosten und den Streben. Das andere Ende, die Mauer und ihre Lager, die Pumpe, das Gewicht, die Rohre, der Boden und alle Maße sind erfunden, ebenso die Kräfte, die das Tempo bestimmen. Das Dampfventil und der Wasserablauf sind weggelassen. Der Zylinder ist durchsichtig gezeichnet, damit man Kolben und Dampf sieht.",
  values: { "Steam in": "Dampf strömt ein", "No spray": "Kein Strahl", "Air pushes": "Luft drückt", "Cold spray": "Kalter Strahl" },
  keep: ["kPa"],
  text: "Altmodische einfachwirkende Balancier-Pumpmaschine nach dem atmosphärischen Prinzip, mit Kettenverbindung zwischen Kolbenstange und einem Segment am Ende des Balanciers. Der Zylinder ist oben offen. Dampf von sehr niedrigem Druck wird unter den Kolben eingelassen, und das Gewicht der Pumpenstange usw. am anderen Ende des Balanciers hilft, den Kolben anzuheben. Der Dampf wird dann durch Einspritzung kondensiert, und so entsteht unter dem Kolben ein Vakuum, worauf dieser durch den Luftdruck nach unten gedrückt wird und dadurch die Pumpenstange hochzieht."
});
