M507.tr(131, {
  title: "Sleufarm en getande sector",
  lede: "Een draaiende schijf heeft een pen die in een lange sleuf glijdt. De sleuf zit in een arm die heen en weer wiegt. De arm draagt een stuk van een tandwiel, een sector. Die duwt een rechte staaf met tanden, een tandheugel, heen en weer.",
  alt: "Een ronde schijf met een rode pen bij de rand. De pen zit in een lange sleuf in een arm die omhoog en naar rechts wijst. De arm wiegt op een draaipunt onder de schijf. Een waaiervormig stuk tandwiel zit vast aan de arm en grijpt in een getande staaf die onderaan op een ronde stang ligt.",
  parts: {
    disc: { name: "Schijf", note: "De ronde schijf draait met gelijkmatige snelheid. Het is het enige onderdeel dat wordt aangedreven." },
    pin: { name: "Krukpen", note: "De rode pen op de schijf. Hij glijdt langs de sleuf op en neer terwijl hij rondgaat. Kijk hoe hij de arm naar elke kant duwt." },
    arm: { name: "Sleufarm en sector", note: "De arm en de waaier met tanden zijn één stuk. Ze wiegen samen om één draaipunt." },
    rack: { name: "Tandheugel", note: "De rechte staaf met tanden, op een ronde stang die door twee blokken schuift. Hij beweegt heen en weer. Kijk naar de rode band op de stang." }
  },
  controls: { r: { label: "Afstand van de pen tot het midden", presets: { "25": "Dichtbij", "40": "Middel", "54": "Ver" } } },
  readouts: { d: "Schijf", a: "Sector", x: "Tandheugel" },
  how: [
    "De schijf draait rond en rond. Zijn rode pen glijdt langs de sleuf en duwt de arm naar links en dan naar rechts. De arm en de sector wiegen samen en de tanden van de sector duwen tegen de tanden van de tandheugel.",
    "De schijf draait helemaal rond, maar de arm zwaait alleen heen en weer. De tandheugel draait dus niet. Hij schuift de ene kant op en dan terug. Hoe verder de pen van het midden van de schijf zit, hoe breder de arm zwaait en hoe langer de tandheugel schuift.",
    "Probeer Dichtbij, dan Ver. Kijk naar de rode band op de stang en zie hoe ver hij elke keer gaat."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De achterplaat, de voet, de draaipen, de twee blokken die de stang vasthouden, de maten en het aantal tanden zijn verzonnen. De ramen in de sector zijn weggelaten. De keuze van de afstand van de pen is toegevoegd om te laten zien wat die verandert.",
  text: "Door de schijf te draaien met de krukpen die in de sleufarm werkt, krijgt de tandheugel onderaan een heen en weer gaande rechtlijnige beweging door het wiegen van de getande sector."
});
