M507.tr(143, {
  title: "Schuivende worm en heen en weer gaand frame",
  lede: "Een draaiende as drijft een schroef aan, een worm, die een tandwiel draait, een wormwiel. Het wiel en de schroef rijden samen op een klein frame. Een stang van het wiel naar een vaste paal duwt het frame heen en weer. Een gelijkmatige draaiing wordt een heen en weer schuiven.",
  alt: "Een lange horizontale as, vastgehouden door twee rechtopstaande palen, met een katrol op zijn linkereind. Een korte schroef zit op de as boven een tandwiel. Een klein frame houdt beide vast en schuift op een staaf. Een stang verbindt een pen op het wiel met de rechterpaal.",
  parts: {
    worm: { name: "Aandrijfas en worm", note: "De katrol draait de lange as. De worm schuift langs de as maar draait ermee mee. Kijk naar de rode strepen om te zien hoe de as draait." },
    wheel: { name: "Wormwiel", note: "De worm draait dit wiel langzaam. Een pen bij de rand houdt één eind van de stang vast. Kijk naar de rode tand." },
    frame: { name: "Heen en weer gaand frame", note: "Een klein frame dat de worm en het wiel vasthoudt. Het schuift heen en weer langs een staaf van het vaste frame." },
    rod: { name: "Drijfstang", note: "Een stang van de pen op het wiel naar de vaste paal rechts. Terwijl de pen rondgaat, duwt en trekt de stang het frame. Kijk naar de rode streep." }
  },
  controls: { pin: { label: "Pen op het wiel", options: { "20": "Dicht bij het midden", "33": "Halverwege", "45": "Dicht bij de rand" } } },
  readouts: { in: "As", wh: "Wiel", sl: "Frame" },
  speed: { label: "Snelheid van de as" },
  how: [
    "Draai de katrol en de lange as draait de worm. De worm schuift op de as maar kan er niet op draaien, omdat een spie in zijn naaf in een groef in de as past. Zijn schroefdraad duwt de tanden van het wiel rond, een tand per omwenteling.",
    "Het wiel en de worm zitten allebei in een klein frame dat op een staaf schuift. Het wiel heeft een pen bij zijn rand. Een stang verbindt die pen met de vaste paal rechts. Terwijl het wiel draait, zwaait de pen rond en duwt en trekt de stang het frame.",
    "De worm wordt met het frame meegevoerd, dus hij blijft in de pas met het wiel. Probeer de pen dicht bij het midden, dan dicht bij de rand, en vergelijk hoe ver het frame schuift."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De palen, de voet, de staaf, de maten, het aantal tanden en de plaatsen van de pen zijn verzonnen. De spie en de groef zijn niet getekend; de worm draait gewoon mee met de as. Het wiel heeft gewone rechte tanden, zoals getekend. Een echt wormwiel heeft schuine, holle tanden.",
  text: "Cirkelbeweging in wisselende rechtlijnige beweging. De beweging wordt links via een katrol op de wormas overgebracht. De worm schuift op de as, maar wordt erdoor meegedraaid door middel van een in de as gesneden groef en een spie in de naaf van de worm. De worm wordt gedragen door een klein heen en weer gaand frame, dat op een horizontale staaf van het vaste frame schuift, en het heen en weer gaande frame draagt ook het getande wiel waarin de worm grijpt. Het ene eind van een drijfstang is rechts aan het vaste frame bevestigd en het andere aan een krukpen die in het getande wiel zit. Door de wormas te draaien wordt de draaiende beweging door de worm aan het wiel overgebracht, dat, terwijl het draait, door de drijfstang gedwongen wordt een wisselende heen en weer gaande beweging te maken."
});
