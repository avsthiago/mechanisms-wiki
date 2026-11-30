M507.tr(444, {
  title: "Bélier hydraulique",
  lede: "L’eau qui descend d’un réservoir est arrêtée d’un coup, encore et encore. À chaque fois, sa poussée force un peu d’eau dans un récipient plein d’air. L’air comprimé lance un jet plus haut que le réservoir d’où tout vient, sans pompe et sans moteur.",
  alt: "Dessin en coupe. Un réservoir en haut à gauche alimente un tuyau qui descend et longe le fond jusqu’à une boîte. Sur la boîte, il y a deux soupapes : à droite un clapet de décharge avec un poids en forme de boule, à gauche une soupape qui s’ouvre dans un récipient rond plein d’air au-dessus de l’eau. Un fin tuyau monte de l’eau à travers le haut du récipient et lance un jet. Tout se tient dans un bassin peu profond.",
  parts: {
    body: { name: "Réservoir et tuyau d’amenée", note: "L’eau tombe du réservoir par ce long tuyau. C’est l’eau en mouvement dedans qui fait le travail." },
    waste: { name: "Clapet de décharge", note: "Il reste ouvert par son poids et laisse l’eau couler dans le bassin. Quand l’eau va assez vite, il est entraîné vers le haut et claque en se fermant. Regarde la boule rouge." },
    delivery: { name: "Soupape de refoulement", note: "Elle laisse l’eau monter dans le récipient d’air mais jamais redescendre. Elle s’ouvre juste après que le clapet de décharge a claqué." },
    vessel: { name: "Récipient d’air et tuyau du jet", note: "L’air enfermé en haut est comprimé comme un ressort. Il continue de pousser l’eau dans le tuyau du jet entre les coups." }
  },
  controls: { w: { label: "Poids sur le clapet de décharge", options: { light: "Léger", medium: "Moyen", heavy: "Lourd" } } },
  speed: { label: "Vitesse du temps" },
  closed: "Bélier",
  readouts: { jet: "Haut du jet", v: "Débit dans le tuyau", b: "Coups" },
  how: [
    "Le réservoir est au-dessus du bassin. L’eau descend dans le long tuyau et sort par le clapet de décharge à droite. Elle va de plus en plus vite. Quand elle va assez vite, elle entraîne le clapet vers le haut et le ferme d’un claquement.",
    "L’eau en mouvement dans le tuyau ne peut pas s’arrêter d’un coup. Elle continue de pousser, ouvre l’autre soupape et force un peu d’eau dans le récipient d’air. Cela comprime l’air. Puis l’eau s’arrête, rebondit un peu, et le poids rouvre le clapet de décharge. Un nouveau coup commence.",
    "L’air comprimé pousse l’eau dans le fin tuyau tout le temps, donc le jet reste régulier. Son sommet est plus haut que l’eau du réservoir. Essaie un poids léger, puis un lourd, et regarde les coups et le jet. Choisis Fermé pour voir le bélier comme il est de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les tuyaux et la boîte des soupapes sont dessinés carrés, coupés en deux, et le guide du clapet, la goulotte et la taille des pièces ont été inventés. Le mouvement est calculé d’après la chute, la longueur du tuyau et la pression de l’air dans le récipient. Dans la réalité, l’eau s’arrête en une onde de pression bien plus vite que montré ; ici, l’eau du tuyau est traitée comme un seul bloc solide.",
  values: { " a min": " par minute" },
  text: "Bélier hydraulique de Montgolfier. Une petite chute d’eau est employée pour lancer un jet à une grande hauteur ou fournir une alimentation à un niveau élevé. La soupape de droite étant maintenue ouverte par un poids ou par un ressort, le courant qui coule dans le tuyau dans le sens de la flèche s’échappe par là jusqu’à ce que sa pression, vainquant la résistance du poids ou du ressort, la ferme. À la fermeture de cette soupape, la quantité de mouvement du courant surmonte la pression sur l’autre soupape, l’ouvre, et lance une quantité d’eau dans la chambre à air globulaire, par la force expansive de l’air qui y maintient le jet montant de l’ajutage. Quand l’équilibre se produit, la soupape de droite s’ouvre et celle de gauche se ferme. Ainsi, par l’action alternée des soupapes, une quantité d’eau est élevée dans la chambre à air à chaque coup, et l’élasticité de l’air rend l’écoulement uniforme."
});
