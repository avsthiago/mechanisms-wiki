M507.tr(288, {
  title: "Terugslag-echappement",
  lede: "Een gewicht probeert het getande wiel van een klok te laten draaien. Een schommelend stuk in de vorm van een anker laat bij elke zwaai van de slinger maar een tand door. Elke keer dat het een tand vangt, duwt het het wiel ook een beetje terug, en daarom heet het een terugslag-echappement.",
  alt: "Een groot wiel met puntige tanden rond zijn rand. Erboven zit een breed plat stuk in de vorm van een anker, op een pen net boven de top van het wiel. De twee uiteinden buigen naar beneden en eindigen elk in een schuin vlak dat tussen de tanden reikt, een links en een rechts. Een slinger hangt aan dezelfde pen.",
  parts: {
    wheel: { name: "Echappementswiel", note: "Een gewicht, niet getoond, probeert het steeds linksom te draaien. Kijk naar de rode tand. Hij stapt vooruit en wordt voor elke stap een beetje teruggeduwd." },
    anchor: { name: "Anker", note: "Schommelt op de pen boven het wiel. Het schuine vlak aan elk uiteinde is een palet. De twee paletten vangen om beurten een tand." },
    pend: { name: "Slinger", note: "Vast aan het anker en zwaait ermee mee. Zijn lengte bepaalt hoe snel het anker schommelt." }
  },
  controls: { len: { label: "Lengte van de slinger", presets: { "240": "Kort", "280": "Middel", "320": "Lang" } } },
  readouts: { beat: "Slagen", swing: "Zwaai", rec: "Teruggeduwd" },
  how: [
    "Het gewicht probeert het wiel linksom te draaien. Een tand loopt tegen het schuine vlak van een palet en stopt. Het wiel kan niet verder tot de slinger dat palet uit de weg zwaait.",
    "De tand drukt op het schuine vlak en die druk duwt het palet naar buiten. Deze kleine duw bij elke zwaai houdt de slinger gaande. Als het palet vrijkomt, glipt de tand erlangs en valt het andere palet in om aan de overkant een tand te vangen. Maar de slinger stopt niet meteen. Hij brengt het palet een beetje dieper en het schuine vlak duwt de tand achteruit. Die stap terug is de terugslag. Kijk naar de rode tand en het getal bij Teruggeduwd.",
    "De slinger bepaalt het tempo. Een lange slinger zwaait langzamer, dus de slagen liggen verder uit elkaar. Probeer Kort en dan Lang, en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, die de bovenkant van het wiel en het anker toont. De rest van het wiel, de slinger, de achterplaat en de maten zijn verzonnen. Brown zegt dat de vorm van de paletvlakken niet hoeft te worden uitgelegd, dus het zijn hier gewone rechte hellingen. De slinger hangt voor, zodat hij te zien is. Het gewicht dat het wiel laat draaien is weggelaten en zijn trek wordt als constant genomen. De tanden glijden zonder wrijving over de paletten en alleen de slinger en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "Het eerste is wat een terugslag wordt genoemd en het tweede een rust- of dode-slag-echappement voor klokken. Dezelfde verwijsletters geven in beide dezelfde onderdelen aan. Het anker H, L, K wordt door de slingering van de slinger gebracht tot trilling om de as a. Tussen de twee uiteinden of paletten H, K bevindt zich het echappementswiel A, waarvan de tanden afwisselend tegen het buitenvlak van palet K en het binnenvlak van palet H komen. In 289 zijn deze vlakken gesneden volgens een kromme concentrisch met de as a; bijgevolg blijft het wiel volkomen in rust zolang een van de tanden tegen het palet ligt. Vandaar de naam rust of dode slag. In 288 hebben de vlakken een andere vorm, die niet nodig is om uit te leggen, want men begrijpt dat elke vorm die niet concentrisch is met de as a een lichte terugslag van het wiel moet veroorzaken tijdens het ontsnappen van de tand, en vandaar de term terugslag-echappement. Als de paletten bij elke slingering van de slinger tanden loslaten, glijden de uiteinden van de tanden langs de vlakken c, e en d, b, en geven de slinger voldoende impuls."
});
