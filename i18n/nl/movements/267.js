M507.tr(267, {
  title: "Wrijvingskatrol met excentrische armen",
  lede: "Een katrolrand die zijn as maar één kant op aandrijft. Als hij de ene kant op draait, klemmen vier armen erin tegen de rand en draait de as mee. Als hij de andere kant op draait, slippen de armen en blijft de as stil.",
  alt: "Een brede rand van voren gezien, met in het midden een vierkante naaf op de as. Vanuit elke hoek van de naaf reikt een gebogen arm naar buiten, en zijn brede uiteinde rust tegen de binnenkant van de rand. Kleine veren drukken de armen naar buiten. Een pijl boven de rechterbovenkant van de rand wijst met de klok mee.",
  parts: {
    rim: { name: "Rand", note: "De rand van de katrol. Hij draait los op de as en wordt altijd aangedreven." },
    hub: { name: "Naaf en as", note: "Vast aan de as. Hij draait alleen als de armen de rand grijpen." },
    arms: { name: "Armen", note: "Elke arm draait op een pen in een hoek van de naaf. Zijn gebogen uiteinde is zo gevormd dat de arm voorwaarts draaien hem harder tegen de rand duwt." },
    springs: { name: "Veren", note: "Kleine veren die het uiteinde van elke arm lichtjes tegen de rand drukken." }
  },
  controls: { dir: { label: "Rand draait", options: { against: "Tegen de pijl in", with: "Met de pijl mee" } } },
  readouts: { rim: "Rand", shaft: "As", arms: "Armen" },
  viewLabels: { "3d": "Voorkant", side: "Zijkant", top: "3D" },
  how: [
    "De rand draait los op de as. De naaf zit vast aan de as. Vier armen hangen aan pennen in de hoeken van de naaf en veren drukken hun gebogen uiteinden tegen de binnenkant van de rand.",
    "Elke arm helt een beetje achterover vanuit recht naar buiten. Als de rand tegen de pijl in draait, sleept hij het uiteinde van de arm vooruit. Dat probeert de arm rechter te zetten, wat meer ruimte zou vragen dan er is. Dus de arm klemt vast en de rand neemt de naaf en de as mee. Als de rand met de pijl mee draait, sleept hij het uiteinde van de arm terug. Dat kantelt de arm alleen verder om, dus hij kan niet klemmen. De rand glijdt langs en de as blijft stil.",
    "Probeer tegen de pijl in, dan met de pijl mee, en kijk naar de aflezing As. De armen grijpen de ene kant op en slippen de andere, dus de as draait altijd maar één kant op."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De vormen van de armen en de naaf volgen de tekening losjes. De werkende uiteinden van de armen zijn zo gevormd dat ze overal waar ze de rand raken onder dezelfde kleine hoek achterover leunen, die kleiner is dan de hoek waarbij ze zouden glijden. De veren, de schijf achter de rand, het lager en de voet zijn verzonnen. Als de armen slippen, houdt een last op de as hem naar verwachting stil.",
  values: { " rpm": " tpm", "Gripping": "Grijpt", "Slipping": "Slipt" },
  text: "Wrijvingskatrol. Wanneer de rand in de tegengestelde richting van de pijl draait, geeft hij beweging aan de as door middel van de draaibare excentrische armen; maar wanneer hij in de richting van de pijl draait, draaien de armen om hun pennen en staat de as stil. De armen worden door veren tegen de rand gehouden."
});
