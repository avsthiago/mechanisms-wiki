M507.tr(418, {
  title: "Schieberbewegung von Buchanan und Righter",
  lede: "Ein Dampfschieber gleitet auf einem ebenen Spiegel hin und her. Der Dampf drückt ihn fest nach unten, er reibt sich also und nutzt sich ab. Hier halten eine Stange und eine Rolle, die in hängenden Bögen läuft, den Schieber oben, so berührt er den Spiegel nur eben.",
  alt: "In einem aufgeschnittenen Schieberkasten sitzt ein Schieber auf seinem Spiegel. Eine Stange steigt vom Schieber zu einem Stift in einem senkrechten Schlitz nahe der Oberseite auf. In halber Höhe läuft eine Rolle an der Stange in gebogenen Schlitzen in zwei Platten, die an einer Schraube im Kastendeckel hängen.",
  parts: {
    valve: { name: "Schieber", note: "Gleitet auf dem ebenen Spiegel nach links und rechts, um die Dampfkanäle zu öffnen und zu schließen. Dampf darüber drückt ihn nach unten." },
    stem: { name: "Schieberstange", note: "Bewegt den Schieber hin und her. In einer Maschine wird sie von einer Kurvenscheibe auf der Maschinenwelle bewegt, nicht gezeigt." },
    rod: { name: "Stange und Rolle", note: "Unten am Schieber angelenkt. Ihr oberer Stift gleitet in einem senkrechten Schlitz. Achte darauf, wie die roten Rollen an den gebogenen Schlitzen entlanglaufen." },
    arcs: { name: "Hängende Bögen", note: "Zwei Platten mit gebogenen Schlitzen, an einer Schraube im Deckel aufgehängt. Dreht man die Schraube, heben oder senken sie sich." }
  },
  controls: { h: { label: "Höhe der Bögen", presets: { "-5": "Zu tief", "0": "Gerade berührend", "8": "Zu hoch" } } },
  closed: "Schieberkasten",
  readouts: { x: "Schieber", gap: "Spalt unter dem Schieber", seat: "Drückt auf den Spiegel" },
  how: [
    "Achte darauf, wie der Schieber nach links und rechts gleitet. Die Stange neigt sich erst in die eine, dann in die andere Richtung. Ihr oberer Stift geht im senkrechten Schlitz auf und ab, und die roten Rollen laufen an den gebogenen Schlitzen in den hängenden Platten entlang.",
    "Dampf füllt den Kasten und drückt den Schieber auf seinen Spiegel. Ohne Hilfe lässt dieser Druck den Schieber stark reiben. Hier hängt der Schieber an der Stange, und die Stange hängt an den Rollen, die in den gebogenen Schlitzen ruhen. Die Kurve ist genau der Weg der Rollen, der Schieber bleibt also auf ganzer Strecke gleich hoch.",
    "Die Schraube bestimmt, wie hoch die Bögen hängen. Zu tief, und die Rollen schweben frei, der Dampf drückt den Schieber also fest an. Zu hoch, und der Schieber hebt sich vom Spiegel, und Dampf entweicht darunter. Probiere alle drei aus und achte auf die Rollen und den Spalt. Wähle Geschlossen, um den Schieberkasten von außen zu sehen."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown sagt nicht, was den Schieber bewegt, hier tut es eine Stange durch die Seite des Kastens. Der Kasten ist aufgeschnitten, damit man ins Innere sieht. Wie die Bögen an der Schraube hängen, die Führung für den oberen Stift und alle Größen sind erfunden.",
  values: { "Hard": "Fest", "Not at all": "Gar nicht", "Lightly": "Leicht" },
  text: "Buchanan & Righters patentierte Schieberbewegung. Der Schieber A ist am unteren Ende der Stange B befestigt und kann auf dem Schieberspiegel waagerecht gleiten. Das obere Ende der Stange B ist an einem Stift befestigt, der in senkrechten Schlitzen gleitet, und eine an dieser Stange befestigte Rolle C gleitet in zwei aufgehängten und senkrecht verstellbaren Bögen D. Diese Anordnung soll verhindern, dass der Schieber durch den Dampfdruck mit zu großer Kraft gegen seinen Spiegel gedrückt wird, und ihn von der Reibung entlasten."
});
