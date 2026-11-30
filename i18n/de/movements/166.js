M507.tr(166, {
  title: "Kurbel und Stange mit Langloch",
  lede: "Eine Scheibe dreht einen Stift im Kreis. Der Stift sitzt in einem langen Schlitz am Ende einer Stange. Die Stange zieht eine Form hin und her, aber an jedem Ende des Wegs gleitet der Stift im Schlitz, und die Form wartet. Eine Ziegelpresse nutzt das, damit der Ton Zeit hat, hineinzufallen.",
  alt: "Eine große runde Scheibe mit einem roten Stift nahe ihrem Rand. Eine flache Stange liegt quer über der Scheibe, mit einer abgerundeten Schlitzschlaufe um den Stift, und läuft nach rechts zu einer grünen Form auf einem Tisch.",
  parts: {
    disc: { name: "Kurbelscheibe und Welle", note: "Eine runde Scheibe auf einer Welle. Sie trägt den Stift, also läuft der Stift im Kreis, wenn sich die Scheibe dreht." },
    pin: { name: "Kurbelzapfen", note: "Der rote Stift, fest auf der Scheibe. Achte darauf, wie er an jedem Ende des Wegs im Schlitz gleitet." },
    rod: { name: "Stange mit Schlitz", note: "Eine Stange mit einem langen Schlitz an ihrem Ende. Der Stift zieht oder schiebt sie nur, wenn er ein Ende des Schlitzes erreicht. Dazwischen wartet die Stange." },
    mould: { name: "Ziegelform", note: "Der Block am fernen Ende der Stange. Er gleitet auf einem Tisch und steht an jedem Ende seines Wegs still." }
  },
  controls: { w: { label: "Länge des Schlitzes", options: { 10: "Kurz", 23: "Wie gezeichnet", 45: "Lang" } } },
  readouts: { x: "Lage der Form", s: "Hub" },
  how: [
    "Die Scheibe dreht sich, und der rote Stift läuft im Kreis. Die Stange hat an ihrem Ende einen langen Schlitz, und der Stift sitzt darin. Das ferne Ende der Stange ist an einer Form angestiftet, die auf einem Tisch gleitet.",
    "Nahe der Mitte des Wegs drückt der Stift auf ein Ende des Schlitzes und zieht Stange und Form mit. Nahe jedem Ende des Wegs bewegt sich der Stift mehr quer als längs, also gleitet er nur im Schlitz, und die Form steht still. In einer Ziegelpresse wartet die Form an einem Ende, während Ton hineinfällt, und am anderen, während der Ziegel herausgenommen wird.",
    "Probiere „Kurz“ aus, dann „Lang“. Ein kurzer Schlitz ergibt einen langen Weg und kurze Pausen. Ein langer Schlitz ergibt einen kurzen Weg und lange Pausen. Achte darauf, wie die Hubanzeige zwischen „Bewegt sich“ und „Ruht“ wechselt."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Tisch, die Form, die Platte hinter der Scheibe und alle Maße sind erfunden. Der kurze und der lange Schlitz wurden zum Vergleich ergänzt.",
  values: { "Moving": "Bewegt sich", "Resting": "Ruht" },
  text: "Die Drehung der Scheibe, die den Kurbelzapfen trägt, gibt der Pleuelstange eine Hin-und-her-Bewegung, und der Schlitz erlaubt es der Stange, am Ende jedes Hubs in Ruhe zu bleiben; sie wurde in einer Ziegelpresse verwendet, in der die Pleuelstange eine Form vor und zurück zieht und sie am Ende jedes Hubs ruhen lässt, damit der Ton hineingegeben und der Ziegel herausgenommen werden kann."
});
