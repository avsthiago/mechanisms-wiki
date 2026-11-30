M507.tr(216, {
  title: "Binnen- en buitenwielen met deels tanden",
  lede: "Een grote ring met tanden aan de binnenkant en een binnenwiel met tanden aan de buitenkant zitten aan elkaar vast en draaien gelijkmatig. Ze drijven om de beurt één klein tandwiel aan. Het kleine wiel gaat langzaam de ene kant op en dan snel terug.",
  alt: "Een grote rechtopstaande ring met tanden aan de binnenkant van de bovenste helft. In het midden zit een binnenwiel met alleen tanden op de onderste helft. Een klein tandwiel onder het midden grijpt in het binnenwiel en op zijn beurt in de ring. Een kruk draait de ring en het binnenwiel samen.",
  parts: {
    ring: { name: "Ringwiel", note: "Een grote ring met tanden aan de binnenkant van maar de helft van de rand. Hij zit vast aan het binnenwiel, en de kruk draait ze samen." },
    wheel: { name: "Binnenwiel", note: "Een tandwiel met tanden op maar de helft van de rand. Het zit in het midden van de ring en draait mee." },
    pinion: { name: "Rondsel", note: "Het kleine tandwiel dat wordt aangedreven, eerst door het binnenwiel en dan door de ring. Kijk hoe de rode streep van richting verandert." },
    crank: { name: "Kruk", note: "De handgreep die de ring en het binnenwiel draait. In een echte machine zou een motor dit doen." }
  },
  controls: { teeth: { label: "Tanden", options: { half: "Half en half", equal: "Even veel" } } },
  readouts: { out: "Rondsel", turns: "Verplaatst" },
  how: [
    "Draai aan de kruk en de ring en het binnenwiel draaien samen. Het rondsel zit tussen beide. Op elk moment heeft maar één van beide tanden bij het rondsel. Als de tanden van het binnenwiel er zijn, draait het rondsel langzaam de andere kant op dan het binnenwiel.",
    "Als de tanden van de ring aan komen draaien, draait het rondsel dezelfde kant op als de ring, en veel sneller. Die tanden zitten ver van het midden, dus bewegen ze snel en duwen het rondsel snel rond. Het rondsel gaat langzaam de ene kant op en snel de andere kant op.",
    "Bij Half en half, zoals Brown het tekende, passeren meer tanden van de ring dan van het binnenwiel. Dus gaat het rondsel verder terug dan vooruit, en kruipt het één kant op rond. Probeer Even veel en kijk hoe de teller Verplaatst telkens terugkomt op nul."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De kruk, de schijf achter de ring, de plaat, de paal die het rondsel draagt, de maten en het aantal tanden zijn verzonnen. De tanden aan beide uiteinden van beide getande delen zijn afgesneden tot stompjes. Anders zou het rondsel ertegen stoten als het van richting verandert. De keuze Even veel is toegevoegd: daarmee heeft de ring minder tanden en het binnenwiel meer, zodat het rondsel heen en weer zwaait in plaats van rond te kruipen.",
  values: { " turns": " omwentelingen" },
  text: "De uitwendige en inwendige onvolledige tandwielen grijpen afwisselend in het rondsel en geven een langzame voorwaartse en een snelle achterwaartse beweging."
});
