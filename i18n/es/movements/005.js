M507.tr(5, {
  title: "Correa con polea tensora",
  lede: "Dos poleas están unidas por una correa algo floja. Una polea pequeña montada en una palanca puede apretarse contra ella. Apretada, tensa la correa y la polea de arriba gira. Si la sueltas, la correa cuelga floja y la polea de arriba se para.",
  alt: "Dos poleas con radios, una sobre la otra, unidas por una correa plana abierta. A la izquierda, una polea pequeña en una palanca con mango empuja la correa hacia dentro.",
  parts: {
    drive: { name: "Polea motriz", note: "La polea de abajo. Un motor la mantiene girando todo el tiempo." },
    driven: { name: "Polea conducida", note: "La polea de arriba. Solo gira cuando la correa está tensa. Fíjate en su radio oscuro." },
    jockey: { name: "Polea tensora", note: "Una polea pequeña en una palanca. Empuja el mango y aprieta la correa hacia dentro. Fíjate en cómo recoge la correa floja." },
    belt: { name: "Correa", note: "Un aro plano de cuero. Es un poco demasiado larga para estar tensa por sí sola. Fíjate en la marca roja mientras da vueltas." }
  },
  controls: { press: { label: "Empujar el mango", presets: { "0": "Soltar", "0.5": "A medias", "1": "Apretada" } } },
  readouts: { in: "Polea de abajo", out: "Polea de arriba", belt: "Correa" },
  how: [
    "La polea de abajo arrastra la correa, y la correa arrastra la polea de arriba. Eso solo funciona si la correa se agarra a las dos poleas. Una correa floja resbala sobre ellas.",
    "La correa se hace un poco demasiado larga. Cuando se aprieta la polea pequeña, dobla la correa hacia dentro y recoge el largo que sobra. Entonces la correa queda tensa y se agarra. Cuando se suelta, el largo que sobra cuelga flojo por el otro lado.",
    "Prueba soltar, luego a medias, luego apretada. A medias, la correa sigue algo floja y resbala, así que la polea de arriba gira despacio. Fíjate en cómo se encoge el bulto del lado derecho al subir la velocidad."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y la descripción de Brown. Los tamaños, el armazón y la palanca que sostiene la polea pequeña son inventados. Brown no muestra dónde gira la palanca. Una correa floja de verdad se hunde por los dos lados; aquí toda la holgura se muestra en el lado derecho.",
  values: { "Tight": "Tensa", "Slipping": "Resbalando", "Slack": "Floja" },
  text: "Se parece a la 1, con la adición de una polea tensora móvil, B. Cuando esta polea se aprieta contra la correa para recoger la holgura, la correa transmite el movimiento de una de las poleas grandes a la otra; pero cuando no se aprieta, la correa queda tan floja que no transmite movimiento."
});
