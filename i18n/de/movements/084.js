M507.tr(84, {
  title: "Kurvenscheibe und doppelter Zahnstangenrahmen",
  lede: "Eine sich drehende Kurvenscheibe kann einen Rahmen nach links schieben, nach rechts schieben oder in Ruhe lassen. Was geschieht, hängt nur davon ab, wie hoch der Rahmen hängt. Eine Maschine nutzte das, um ihr Dampfventil Stück für Stück zu öffnen oder zu schließen.",
  alt: "Ein langer Rahmen mit runden Enden hat Sägezähne an seinen oberen und unteren Innenkanten. Er hängt an einer Stange in einer Schlaufe, deren Stifte in einem Schlitz des Rahmens sitzen. Ein Rad mit vier Armen dreht sich in der Mitte des Rahmens, und ein Zapfen an jedem Arm kann eine Zahnreihe erreichen. Stangen an den Enden des Rahmens gleiten durch Schlitze in zwei Pfosten.",
  parts: {
    cam: { name: "Kurvenscheibe", note: "Ein Rad mit einem kurzen Zapfen an jedem seiner vier Arme. Es dreht sich ständig. Achte auf den roten Zapfen, um die Umdrehungen zu zählen." },
    frame: { name: "Zahnstangenrahmen", note: "Ein Rahmen mit einer Reihe Sägezähne an seiner Oberkante und einer weiteren an seiner Unterkante. Seine Endstangen gleiten in den Schlitzen der beiden Pfosten." },
    rod: { name: "Hängestange", note: "Hält den Rahmen an einer Schlaufe mit zwei Stiften. Die Stifte sitzen in einem langen Schlitz, der Rahmen kann also seitlich gleiten, muss aber mit der Stange auf und ab gehen." }
  },
  controls: { rod: { label: "Stange", options: { up: "Oben", mid: "Mitte", down: "Unten" } } },
  readouts: { turns: "Kurvenscheibe", pos: "Rahmen" },
  how: [
    "Die Kurvenscheibe dreht sich in der Lücke zwischen den beiden Zahnreihen. Wenn der Rahmen in der Mitte hängt, verfehlen die Zapfen beide Reihen. Die Kurvenscheibe dreht sich, und der Rahmen bleibt still.",
    "Hebe die Stange, und die untere Zahnreihe kommt in den Weg der Zapfen. Die Zapfen gehen am tiefsten Punkt des Kreises nach rechts vorbei, also schiebt jeder den Rahmen um einen Zahn nach rechts. Senke die Stange, und die obere Reihe trifft stattdessen die Zapfen. Am höchsten Punkt des Kreises bewegen sie sich nach links, also geht der Rahmen nach links. Wenn einer Reihe die Zähne ausgehen, verfehlen die Zapfen sie, und der Rahmen bleibt am Ende seines Schlitzes stehen.",
    "Das Modell öffnet mit gehobener Stange. Zähle: Vier Zapfen bewegen den Rahmen bei jeder Umdrehung der Kurvenscheibe um vier Zähne. Probiere dann Mitte aus, dann Unten. In einer Maschine hob oder senkte ein Fliehkraftregler die Stange, und der Rahmen öffnete oder schloss das Dampfventil."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Brown zeigt die Kurvenscheibe als Speichenrad, deshalb trägt hier jeder Arm einen Zapfen, der die Zähne erreicht. Die Pfosten, der Sockel, der obere Balken, der die Stange führt, der Ständer der Welle und alle Größen und Zähnezahlen sind erfunden. Die Zahnreihen sind kurz gehalten, damit sie genau enden, wenn der Rahmen die Enden seines Schlitzes erreicht.",
  values: { " turns": " Umdrehungen", " teeth": " Zähne" },
  text: "Der doppelte Zahnstangenrahmen B hängt an der Stange A. Der Kurvenscheibe D wird eine stetige Drehbewegung erteilt. Wenn die Welle der Kurvenscheibe in der Mitte zwischen den beiden Zahnstangen liegt, wirkt die Kurvenscheibe auf keine von beiden; durch Heben oder Senken der Stange A aber wird entweder die untere oder die obere Zahnstange in die Reichweite der Kurvenscheibe gebracht und der Zahnstangenrahmen nach links oder rechts bewegt. Diese Bewegung wurde in Verbindung mit dem Regler einer Maschine verwendet, wobei die Stange A mit dem Regler und der Zahnstangenrahmen mit dem Drosselventil oder Regelventil verbunden war."
});
