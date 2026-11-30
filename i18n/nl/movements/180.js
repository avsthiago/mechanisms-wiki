M507.tr(180, {
  title: "Enkele werkbankklem",
  lede: "Een gebogen bek draait op een schroef naast een vaste strip. Duw een plank omlaag ertussen en de plank draait de bek door hem aan te raken. De bek klemt de plank dan tegen de strip en houdt hem vast.",
  alt: "Een hoge vaste strip links. Ernaast staat een plank rechtop. Rechts een gebogen oranje bek in de vorm van een haak, vastgehouden door een grote ronde schroef. De binnenrand van de bek raakt de plank.",
  parts: {
    drive: { name: "Vast zijstuk", note: "Een strip die op de werkbank is vastgeschroefd. Hij beweegt niet. De plank wordt ertegenaan gedrukt." },
    driven: { name: "Gebogen bek", note: "Hij kan alleen draaien op zijn schroef. Zijn binnenrand is gebogen, dus hij komt dichter bij de strip als hij de ene kant op draait. Kijk naar de rode stip." },
    out: { name: "Plank", note: "Het hout dat wordt vastgehouden. Als je het omlaag duwt, draait de bek. Als de bek ertegen is vastgeklemd, kan het niet verder." },
    crank: { name: "Draaischroef", note: "Het ene vaste punt van de bek. De bek draait eromheen, en niets anders houdt de bek vast." }
  },
  controls: { wood: { label: "Plank", options: { thin: "Dun", mid: "Gemiddeld", thick: "Dik" } } },
  readouts: { depth: "Naar binnen geduwd", turn: "Bek gedraaid" },
  how: [
    "Duw de plank omlaag. Zijn onderste hoek glijdt langs de gebogen rand van de bek en duwt hem. De bek kan alleen op zijn schroef draaien, dus hij zwaait opzij om de plank door te laten.",
    "Als de plank voorbij het smalste deel van de bocht is, blijft de bek gedraaid en drukt hij tegen de plank, geholpen door een lichte veer. Een dikkere plank draait de bek verder, en zijn onderkant zwaait naar binnen tot de plank niet dieper kan. Als je de plank omhoog trekt, draait de bek terug naar de strip, dus de greep wordt steviger.",
    "Probeer de dunne plank, dan de dikke. Kijk hoe ver elk naar binnen gaat voordat hij wordt vastgehouden, en hoe ver de bek draait."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat de strip, de bek en de schroef zien, van bovenaf gezien. De omtrek van de bek is overgetrokken van de tekening. De plank, de achterplaat, de keuzes voor de dikte en de diepte van de plank zijn verzonnen. De bek heeft een lichte veer zodat hij tegen de strip rust als hij leeg is. Het contact is precies berekend uit de omtrek van de bek en de randen van de plank.",
  values: { " deg": " graden" },
  text: "Dit verschilt alleen van 174 doordat het bestaat uit een enkele draaiende klem die samenwerkt met een vast zijstuk."
});
