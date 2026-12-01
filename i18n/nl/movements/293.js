M507.tr(293, {
  title: "Duplex-echappement",
  lede: "Een wiel doet hier twee dingen. Zijn lange puntige tanden leunen op een kleine rol aan de onrust en houden het wiel stil. Zijn korte stiften geven de onrust een duw, een keer bij elke zwaai heen en terug. Het werd gebruikt in horloges.",
  alt: "Een wiel met lange puntige tanden rond de rand en een ring korte stiften die van zijn vlak oprijzen. Boven de top van het wiel zit de as van een zwaaiende onrust. Een kleine rol met een inkeping zit op die as, waar de punt van een tand hem raakt, en een lange dunne arm reikt van de as omlaag naar de stiften.",
  parts: {
    wheel: { name: "Echappementswiel", note: "De hoofdveer van het horloge, niet getoond, probeert het steeds rechtsom te draaien. De lange tanden houden het vast en de korte stiften op zijn vlak duwen. Kijk naar de rode stip om te zien hoe het verder gaat." },
    roller: { name: "Rol en palet", note: "Beide zitten vast op de as van de onrust. De kleine rol heeft een inkeping die een tand doorlaat. De lange arm, het palet genoemd, wordt door de stiften geduwd." },
    balance: { name: "Onrust", note: "Een wiel dat de ene kant op zwaait en dan de andere. Het neemt de rol en het palet mee rond." },
    spring: { name: "Onrustveer", note: "Een opgerolde strook, aan zijn buitenuiteinde aan het frame vast en aan zijn binnenuiteinde aan de onrust. Ze trekt de onrust altijd terug naar het midden." }
  },
  controls: { spring: { label: "Onrustveer", options: { s: "Zacht", m: "Middel", h: "Stijf" } } },
  readouts: { beat: "Slagen", swing: "Zwaai" },
  how: [
    "Het wiel probeert altijd te draaien. De punt van een lange tand leunt op de kleine rol, dus het wiel kan niet bewegen. De rol draait met de onrust heen en weer en de tand glijdt er gewoon over.",
    "De rol heeft een inkeping. Als de onrust linksom zwaait, komt de inkeping langs en glipt de tand erin en wordt doorgelaten. Het wiel is vrij en springt vooruit. Meteen haalt een stift op het wiel het palet in en duwt het mee. Die duw houdt de onrust gaande. Dan landt de volgende lange tand op de rol en staat het wiel weer stil.",
    "Bij de zwaai terug ontmoet de inkeping de tand de andere kant op. De tand zakt er een beetje in en wordt er weer uit geduwd, dus het wiel gaat niet verder. Zo is er een stap per twee slagen. De onrustveer bepaalt het tempo. Probeer Zacht en dan Stijf, en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, die alleen de bovenkant van het wiel toont. De rest van het wiel, de onrust met zijn opgerolde veer, de achterplaat en de maten zijn verzonnen. Het palet is hier recht en op de tekening gebogen. De inkeping is gedraaid naar de plek op de rol waar hij moet zitten om het wiel te laten werken. De hoofdveer is weggelaten en zijn duw op het wiel wordt als constant genomen. De tand glijdt zonder wrijving over de rol en alleen de onrust en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "Duplex-echappement, voor horloges, zo genoemd omdat het kenmerken van het rechte en het kroonwiel combineert. De as van de onrust draagt het palet B, dat bij elke slingering een impuls krijgt van de kroontanden. In de as A van het onrustwiel is een inkeping gesneden waarin de tanden rond de rand van het wiel achtereenvolgens vallen nadat elk van de kroontanden het impulspalet B is gepasseerd."
});
