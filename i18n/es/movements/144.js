M507.tr(144, {
  title: "Tenazas extensibles",
  lede: "Tiras de metal se cruzan como unas tijeras y están unidas por pasadores. Cuando el extremo derecho se empuja un poco hacia dentro y hacia fuera, el extremo izquierdo se mueve mucho más. Los juguetes con pinza y las bombas antiguas usaban esto para llegar lejos con un empujón pequeño.",
  alt: "Un zigzag de barras cruzadas unidas por pasadores, con un anillo en cada extremo y una varilla que sale de cada anillo. Un bloque está bajo el cruce más cercano al extremo derecho y lo mantiene quieto.",
  parts: {
    input: { name: "Varilla motriz", note: "La varilla que empujas y de la que tiras. Solo se mueve un trecho corto." },
    link: { name: "Barras cruzadas", note: "Barras iguales unidas en el medio y en los extremos. Se abren y se cierran como unas tijeras." },
    pin: { name: "Pasadores", note: "Cada pasador es una bisagra. Fíjate en los pasadores de arriba y de abajo. Se separan y se juntan cuando las barras se abren y se cierran." },
    output: { name: "Varilla movida", note: "La varilla del extremo lejano del zigzag. Se mueve mucho más que la varilla de la derecha." }
  },
  controls: { n: { label: "Cruces" } },
  readouts: { i: "Varilla de la derecha", o: "Varilla de la izquierda" },
  how: [
    "Todas las barras tienen el mismo largo. Donde dos barras se cruzan, un pasador las une por el medio. El bloque mantiene quieto el cruce más cercano al extremo derecho. Las dos varillas solo pueden alejarse de él o acercarse a él.",
    "Cuando la varilla de la derecha sale un poco, cada rombo del zigzag se hace un poco más ancho. Todos los ensanchamientos se suman a lo largo de la cadena. La varilla de la izquierda tiene más rombos entre ella y el bloque, así que se mueve más.",
    "Prueba 3 cruces, luego 5, luego 7. Compara las dos lecturas. La varilla de la izquierda se mueve tres, cinco o siete veces lo que la de la derecha."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El bloque, su base, las dos capas de barras, las longitudes de las varillas y todos los tamaños son inventados. Brown muestra cuatro rombos. Los distintos números de cruces se añadieron para comparar.",
  text: "Un sistema de palancas cruzadas, llamado \"tenazas extensibles\". Un movimiento rectilíneo alternativo corto de la varilla de la derecha dará un movimiento similar pero mucho mayor a la varilla de la izquierda. Se usa con frecuencia en los juguetes de los niños. Se ha aplicado en Francia a una máquina para levantar barcos hundidos; también se aplicó a las bombas de los barcos, hace tres cuartos de siglo."
});
