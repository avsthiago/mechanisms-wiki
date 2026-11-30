M507.tr(394, {
  title: "Cremallera sin fin de Parsons",
  lede: "Un pistón de vapor empuja un largo bastidor hacia dentro y hacia fuera. Los dientes de todo el interior del bastidor hacen girar un engranaje pequeño, siempre hacia el mismo lado. Así el empuje de ida y vuelta se convierte en un giro constante, sin manivela.",
  alt: "Un bastidor largo y plano con los extremos redondeados y dientes en todo el borde interior de su abertura. Un engranaje pequeño está dentro de la abertura y engrana con la hilera superior de dientes. Una varilla va del extremo derecho del bastidor a un cilindro de vapor transparente que oscila sobre dos clavijas.",
  parts: {
    rack: { name: "Cremallera sin fin", note: "Un bastidor con dientes en todo el interior de su abertura y una varilla hasta el pistón. El vapor lo empuja hacia dentro y hacia fuera." },
    pinion: { name: "Piñón", note: "Un engranaje pequeño, llamado piñón, en un eje que se queda en su sitio. Siempre gira hacia el mismo lado. Fíjate en la franja roja para contar sus vueltas." },
    flanges: { name: "Dos bridas", note: "Dos placas redondas detrás del engranaje, una grande y una pequeña. Corren por una ranura en el lado del bastidor y mantienen engranados los dientes del engranaje." },
    piston: { name: "Pistón", note: "El vapor lo empuja de un lado a otro dentro del cilindro. Su varilla está fija al bastidor." }
  },
  controls: { dir: { label: "El piñón gira", options: { ccw: "En sentido antihorario", cw: "En sentido horario" } } },
  closed: "Cilindro",
  readouts: { turns: "Piñón", pos: "Pistón" },
  values: { " turns": " vueltas" },
  how: [
    "El vapor empuja el pistón, y la varilla del pistón empuja el bastidor. El bastidor tiene dientes en todo el interior de su abertura. El engranaje pequeño, llamado piñón, está dentro y engrana con la hilera de arriba.",
    "Cuando el bastidor se mueve en un sentido, los dientes de arriba hacen girar el piñón. Al final de la carrera, el piñón rueda por el extremo curvo y llega a la hilera de abajo. Ahora el bastidor vuelve, y los dientes de abajo hacen girar el piñón hacia el mismo lado que antes. Para ello el bastidor tiene que subir y bajar un poco, así que el cilindro oscila sobre dos clavijas. Dos bridas detrás del piñón corren por una ranura del bastidor y evitan que los dientes se salgan.",
    "Prueba En sentido antihorario, luego En sentido horario. Mira hacia dónde se mueve el bastidor mientras el piñón está en la hilera de arriba. Elige Cerrado para ver el cilindro tal como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir de la descripción y el dibujo de Brown. Brown solo muestra el bastidor, el piñón y la varilla. El cilindro oscilante, sus soportes, el cojinete y la base, y todos los tamaños y números de dientes son inventados. Cómo encajan las dos bridas en la ranura es una suposición nuestra: la grande corre contra la pared exterior y la pequeña contra la pared interior. El piñón gira a velocidad constante por ti; en un motor real lo empuja el vapor.",
  text: "Dispositivo patentado de C. Parsons para convertir el movimiento alternativo en rotativo: una cremallera sin fin provista de ranuras en su lado que engrana con un piñón que tiene dos bridas concéntricas de diámetros distintos. Sustituto de la manivela en máquinas de cilindro oscilante."
});
