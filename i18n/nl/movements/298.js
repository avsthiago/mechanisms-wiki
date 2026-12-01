M507.tr(298, {
  title: "Echappement van een oud horloge",
  lede: "Een getand wiel wordt aangedreven door de veer van het horloge. Twee schuine bladen op een schommelende staaf laten het een tand tegelijk door. Tandwielen verbinden de staaf met een grote onrust, die heen en weer zwaait en het geheel afremt.",
  alt: "Een klein rechtopstaand wiel met zaagtanden rondom, laag aan de linkerkant. Een dunne staaf loopt vlak boven de top, met twee kleine schuine bladen erop boven de tanden. Aan zijn rechteruiteinde draagt de staaf een tandwiel met tanden op het vlak. Dat tandwiel laat een klein tandwiel op een rechtopstaande staaf draaien, en een heel grote platte ring, de onrust, zit als een tafelblad bovenop de rechtopstaande staaf.",
  parts: {
    wheel: { name: "Echappementswiel", note: "De veer van het horloge, niet getoond, probeert het steeds te draaien. Zijn bovenste tanden lopen onder de schommelende staaf door. Kijk hoe de rode stip in kleine stappen rondgaat." },
    verge: { name: "Staaf, bladen en tandwiel", note: "De staaf schommelt heen en weer. De twee bladen staan tegengesteld schuin en elke tand moet een blad opzij wiggen om erlangs te komen. Het tandwiel aan het eind heeft zijn tanden op het vlak." },
    balance: { name: "Onrust", note: "Een grote ring op een rechtopstaande staaf met een klein tandwiel. De tandwielen laten hem drie keer zo ver zwaaien als de schommelende staaf. Zijn gewicht zorgt dat elke slag tijd kost." }
  },
  controls: { tau: { label: "Trek van de veer", presets: { "60": "Zwak", "100": "Middel", "160": "Sterk" } } },
  readouts: { beat: "Slagen", swing: "Zwaai" },
  how: [
    "De veer laat het echappementswiel draaien, dus de tanden bovenaan lopen van rechts naar links onder de staaf door. Een tand raakt het eerste blad. Het blad staat schuin, dus de tand wigt het opzij en dat laat de staaf draaien. De tandwielen geven het draaien door aan de grote onrust.",
    "Het blad zwaait opzij tot de tand langs zijn rand glipt. Het wiel springt verder, maar meteen raakt een andere tand het tweede blad. Dat blad staat de andere kant op schuin, dus nu wordt de staaf teruggeduwd. De zware onrust heeft even tijd nodig om te stoppen en ondertussen duwt het blad het wiel zelfs een beetje achteruit. Dan zwaait de onrust de andere kant op. Elke duw en elke glip is een slag.",
    "Niets hier bepaalt het tempo behalve het gewicht van de onrust. Als de veer harder trekt, wordt de onrust sneller heen en weer geslingerd en loopt het horloge voor. Daarom hielden oude horloges de tijd slecht bij. Probeer Zwak en dan Sterk, en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown geeft geen beschrijving, dus de werking van de twee paletten is de beste lezing van zijn plaat. Hier zijn ze gemaakt als platte bladen die schuin op de staaf staan. De palen, de voet, het aantal tanden en de maten zijn verzonnen. De brug die in een echt horloge de bovenkant van de onrust vasthoudt is weggelaten, en de veer die het wiel aandrijft ook. De wrijving die de zwaai gelijkmatig houdt is een eenvoudige schatting.",
  values: { " a min": " per min" },
  text: "Een ouderwets horloge-echappement."
});
