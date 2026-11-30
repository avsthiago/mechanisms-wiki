M507.tr(289, {
  title: "Dode-slag-echappement",
  lede: "Een gewicht probeert het getande wiel van een klok te laten draaien. Een schommelend anker laat bij elke zwaai van de slinger een tand door. Tussen de stappen staat het wiel helemaal stil en wordt het nooit teruggeduwd, en daarom heet het een dode-slag-echappement. Het houdt beter de tijd dan de oudere soort.",
  alt: "Een wiel met veel schuine puntige tanden. Een gebogen arm welft zich over de top van het wiel en omlaag langs beide kanten, en hangt met een rechte steel aan een pen hoog erboven. Elk uiteinde van de arm draagt een klein gebogen blok dat tussen de tanden reikt. Een slinger hangt aan dezelfde pen.",
  parts: {
    wheel: { name: "Echappementswiel", note: "Een gewicht, niet getoond, probeert het steeds linksom te draaien. Kijk naar de rode tand. Hij stapt vooruit en staat dan helemaal stil." },
    anchor: { name: "Anker", note: "Hangt aan de pen bovenaan en schommelt met de slinger mee. Het kleine blok aan elk uiteinde is een palet. De twee paletten vangen om beurten een tand." },
    pend: { name: "Slinger", note: "Vast aan het anker en zwaait ermee mee. Zijn lengte bepaalt hoe snel het anker schommelt." }
  },
  controls: { len: { label: "Lengte van de slinger", presets: { "330": "Kort", "370": "Middel", "410": "Lang" } } },
  readouts: { beat: "Slagen", swing: "Zwaai" },
  how: [
    "Het gewicht probeert het wiel linksom te draaien. De punt van een tand landt op het lange gebogen vlak van een palet en rust daar. Het wiel kan niet bewegen.",
    "Dat gebogen vlak is een deel van een cirkel om de pen bovenaan. Dus als het anker schommelt, glijdt het vlak onder de tand door zonder hem terug te duwen of vooruit te laten kruipen. Het wiel blijft helemaal stil. Als het eind van het vlak onder de tand vandaan glijdt, loopt de tand langs het korte schuine eind en duwt het palet opzij. Die duw houdt de slinger gaande. Dan landt een tand aan de andere kant op het andere palet.",
    "De slinger bepaalt het tempo. Een lange slinger zwaait langzamer, dus de slagen liggen verder uit elkaar. Probeer Kort en dan Lang, en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De slinger, de achterplaat en de maten zijn verzonnen. De paletten zitten iets hoger op het wiel dan Brown ze tekende, zodat de tanden ze rechter raken, en de tanden zijn dunner en leunen verder naar voren zodat de paletten ruimte hebben. De slinger hangt voor, zodat hij te zien is. Het gewicht dat het wiel laat draaien is weggelaten en zijn trek wordt als constant genomen. De tanden glijden zonder wrijving over de paletten en alleen de slinger en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "Het eerste is wat een terugslag wordt genoemd en het tweede een rust- of dode-slag-echappement voor klokken. Dezelfde verwijsletters geven in beide dezelfde onderdelen aan. Het anker H, L, K wordt door de slingering van de slinger gebracht tot trilling om de as a. Tussen de twee uiteinden of paletten H, K bevindt zich het echappementswiel A, waarvan de tanden afwisselend tegen het buitenvlak van palet K en het binnenvlak van palet H komen. In 289 zijn deze vlakken gesneden volgens een kromme concentrisch met de as a; bijgevolg blijft het wiel volkomen in rust zolang een van de tanden tegen het palet ligt. Vandaar de naam rust of dode slag. In 288 hebben de vlakken een andere vorm, die niet nodig is om uit te leggen, want men begrijpt dat elke vorm die niet concentrisch is met de as a een lichte terugslag van het wiel moet veroorzaken tijdens het ontsnappen van de tand, en vandaar de term terugslag-echappement. Als de paletten bij elke slingering van de slinger tanden loslaten, glijden de uiteinden van de tanden langs de vlakken c, e en d, b, en geven de slinger voldoende impuls."
});
