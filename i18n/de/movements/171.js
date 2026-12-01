M507.tr(171, {
  title: "Umsteuerung einer schwingenden Maschine",
  lede: "Zwei Stangen, jede von einem eigenen Exzenter angetrieben, lassen eine gebogene Kulisse schwingen. Ein Stein in der Kulisse bewegt eine Gleitbahn, und die Gleitbahn bewegt das Ventil der Maschine. Wird der Stein an das eine Ende der Kulisse gesetzt, läuft die Maschine in die eine Richtung, am anderen Ende läuft sie rückwärts.",
  alt: "Oben trägt eine Welle zwei runde Scheiben in zwei Ringen. Von jedem Ring hängt eine Stange zu den Enden einer gebogenen Kulisse mit Schlitz. Links ragt ein Griff aus der Kulisse. Eine gerade Stange hängt von einem Stein im Schlitz zu einem gebogenen Bogen mit Schlitz um ein rundes Lager, den Schildzapfen. Zwei senkrechte Pfosten führen den Bogen, und von links kommt ein Arm zu einem Stift in seinem Schlitz.",
  parts: {
    disc: { name: "Exzenterscheiben", note: "Zwei runde Scheiben, fest auf der Welle, jede außermittig. Sie drehen sich in den Ringen und schieben die Stangen auf und ab." },
    rod: { name: "Exzenterstangen", note: "Jede Stange hat oben einen Ring, der um eine Scheibe passt. Das andere Ende ist an einem Ende der Kulisse angestiftet." },
    link: { name: "Kulisse mit Schlitz", note: "Eine gebogene Stange mit einem Schlitz der Länge nach. Die zwei Stangen lassen sie schwingen. Der Griff links verschiebt sie zur Seite." },
    block: { name: "Stein und Stange", note: "Ein Stein läuft im Schlitz der Kulisse und trägt eine gerade Stange. Achte auf ihn. Er folgt der Stange, der er näher ist." },
    slide: { name: "Gebogene Gleitbahn", note: "Ein Bogen um den Schildzapfen mit einem gebogenen Schlitz darin. Er bewegt sich zwischen zwei Pfosten auf und ab, wenn ihn die Stange schiebt." },
    arm: { name: "Ventilarm", note: "Ein Arm auf der Schwingwelle mit einem Stift im Schlitz der Gleitbahn. Der Stift bewegt sich mit der Gleitbahn auf und ab, und das bewegt das Ventil." }
  },
  controls: { b: { label: "Stein im Schlitz", options: { "-1": "Linkes Ende", 0: "Mitte", 1: "Rechtes Ende" } } },
  readouts: { v: "Ventil", s: "Hub", d: "Maschine" },
  how: [
    "Die Welle dreht zwei runde Scheiben, die außermittig befestigt sind, Exzenter genannt. Jede Scheibe schiebt ihre eigene Stange auf und ab. Die zwei Stangen halten die Enden einer gebogenen Kulisse, also schwingt die Kulisse. Achte auf den roten Stein.",
    "Der Stein sitzt im Schlitz der Kulisse und läuft auf einer geraden Stange. Steht er an einem Ende des Schlitzes, macht er die Bewegung der Stange an diesem Ende nach. Steht er am anderen Ende, macht er die der anderen Stange nach, und das Ventil arbeitet andersherum. In der Mitte heben sich die zwei Stangen auf, und das Ventil bewegt sich kaum. Die Stange schiebt eine gebogene Gleitbahn, und ein Stift im Schlitz der Gleitbahn trägt die Bewegung zum Ventil. Der Schlitz ist um den Schildzapfen gebogen, also kann die Maschine schwingen, ohne den Stift zu bewegen.",
    "Probiere „Linkes Ende“ aus, dann „Mitte“, dann „Rechtes Ende“. Achte auf den roten Stein und die Anzeige der Maschine."
  ],
  note: "Dieses Modell ist nach Browns Zeichnung nachgebaut. Der Rahmen, die Pfosten, die Säule für die Schwingwelle, die Größe der Scheiben und der Griff an der Kulisse sind erfunden. Browns Hebel läuft aus der Zeichnung heraus, also ist es hier ein kurzer Griff, der an der Kulisse befestigt ist. Das Schwingen des Zylinders auf seinem Schildzapfen ist nicht gezeigt. Der Arm, der das Ventil bewegt, ist gerade gezeichnet.",
  values: { "Still": "Steht", "Forward": "Vorwärts", "Reverse": "Rückwärts" },
  text: "Ventilsteuerung und Umsteuerung, wie sie bei schwingenden Schiffsmaschinen verwendet wird. Die zwei Exzenterstangen geben der Kulisse mit Schlitz eine schwingende Bewegung, die die gebogene Gleitbahn über dem Schildzapfen bewegt. Im Schlitz der gebogenen Gleitbahn befindet sich ein Stift, der am Arm einer Schwingwelle befestigt ist, die dem Ventil Bewegung gibt. Die Krümmung des Schlitzes in der Gleitbahn ist ein Kreisbogen, der vom Mittelpunkt des Schildzapfens aus beschrieben ist, und da er sich mit dem Zylinder bewegt, stört er den Hub des Ventils nicht. Die zwei Exzenter und die Kulisse gleichen denen der Kulissensteuerung, die bei Lokomotiven verwendet wird."
});
