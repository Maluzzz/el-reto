// Banco de palabras. Añade, quita o cambia las que quieras.
// Cada carta toma 6 palabras al azar de esta lista, sin repetir.
export const PALABRAS = [
  // Animales
  'gato', 'perro', 'caballo', 'vaca', 'oveja', 'cerdo', 'gallina', 'pato', 'conejo', 'ratón',
  'león', 'tigre', 'elefante', 'jirafa', 'mono', 'cebra', 'oso', 'lobo', 'zorro', 'ardilla',
  'tortuga', 'serpiente', 'cocodrilo', 'rana', 'pez', 'tiburón', 'ballena', 'delfín', 'pulpo', 'cangrejo',
  'águila', 'búho', 'loro', 'paloma', 'pingüino', 'mariposa', 'abeja', 'hormiga', 'araña', 'caracol',
  'camello', 'canguro', 'koala', 'murciélago', 'burro',
  'cabra', 'pavo', 'erizo', 'foca', 'hipopótamo', 'rinoceronte', 'búfalo', 'flamenco', 'grulla', 'comadreja',
  'pantera', 'guepardo', 'ciervo', 'jabalí', 'nutria', 'langosta', 'medusa', 'estrella de mar', 'gavilán', 'hámster',

  // Comida y bebida
  'pan', 'queso', 'leche', 'huevo', 'tomate', 'patata', 'cebolla', 'zanahoria', 'lechuga', 'pepino',
  'manzana', 'plátano', 'naranja', 'fresa', 'limón', 'sandía', 'melón', 'uva', 'piña', 'cereza',
  'pizza', 'paella', 'tortilla', 'bocadillo', 'helado', 'tarta', 'galleta', 'chocolate', 'caramelo', 'churro',
  'sopa', 'arroz', 'pollo', 'jamón', 'chorizo', 'sal', 'azúcar', 'café', 'zumo', 'agua',
  'macarrones', 'hamburguesa', 'palomitas', 'yogur', 'mantequilla',
  'pera', 'melocotón', 'kiwi', 'mango', 'espaguetis', 'ensalada', 'salchicha', 'pescado', 'albóndiga', 'horchata',
  'nuez', 'avellana', 'almendra', 'aceituna', 'lechón', 'batido', 'tostada', 'croissant', 'paleta', 'mostaza',

  // Casa y objetos
  'mesa', 'silla', 'cama', 'sofá', 'puerta', 'ventana', 'lámpara', 'espejo', 'reloj', 'llave',
  'cuchara', 'tenedor', 'cuchillo', 'plato', 'vaso', 'taza', 'botella', 'nevera', 'horno', 'lavadora',
  'almohada', 'manta', 'toalla', 'jabón', 'cepillo', 'peine', 'tijeras', 'lápiz', 'libro', 'cuaderno',
  'mochila', 'paraguas', 'gafas', 'teléfono', 'ordenador', 'televisión', 'radio', 'cámara', 'vela', 'escoba',
  'bañera', 'ducha', 'cortina', 'alfombra', 'cajón',
  'armario', 'sillón', 'estante', 'fregadero', 'enchufe', 'bombilla', 'martillo', 'destornillador', 'cuadro', 'escritorio',
  'taburete', 'balcón', 'chimenea', 'papelera', 'tarro', 'candado', 'tornillo', 'clavo', 'hilo', 'aguja',

  // Ropa
  'camiseta', 'pantalón', 'falda', 'vestido', 'zapato', 'bota', 'calcetín', 'sombrero', 'gorra', 'bufanda',
  'guante', 'chaqueta', 'abrigo', 'pijama', 'bañador', 'corbata', 'cinturón', 'bolso', 'anillo', 'collar',
  'jersey', 'chaleco', 'sudadera', 'pantalones cortos', 'sandalia', 'tacón', 'pañuelo', 'impermeable', 'vestuario', 'parka',
  'babero', 'bata', 'pantalón corto', 'chándal', 'camisón', 'boina', 'gafas de sol', 'cadena', 'pulsera', 'diadema',

  // Cuerpo
  'cabeza', 'pelo', 'ojo', 'nariz', 'boca', 'diente', 'lengua', 'oreja', 'cuello', 'hombro',
  'brazo', 'codo', 'mano', 'dedo', 'uña', 'barriga', 'espalda', 'pierna', 'rodilla', 'pie',
  'frente', 'ceja', 'pestaña', 'barbilla', 'labios', 'pecho', 'abdomen', 'gemelo', 'tobillo', 'talón',
  'cabello', 'mentón', 'mejilla', 'sien', 'palma', 'pulgar', 'cintura', 'costilla', 'cadera', 'muslo',

  // Naturaleza y lugares
  'sol', 'luna', 'estrella', 'nube', 'lluvia', 'nieve', 'viento', 'rayo', 'arcoíris', 'fuego',
  'mar', 'playa', 'río', 'lago', 'montaña', 'volcán', 'isla', 'bosque', 'árbol', 'flor',
  'hoja', 'piedra', 'arena', 'desierto', 'cueva', 'selva', 'cascada', 'jardín', 'parque', 'campo',
  'ciudad', 'pueblo', 'calle', 'puente', 'castillo', 'iglesia', 'hospital', 'colegio', 'tienda', 'mercado',
  'cine', 'museo', 'biblioteca', 'aeropuerto', 'estación',
  'primavera', 'otoño', 'tormenta', 'hielo', 'hierba', 'tronco', 'valle', 'océano', 'camino', 'aurora',
  'amanecer', 'atardecer', 'relámpago', 'trueno', 'niebla', 'granizo', 'pradera', 'pantano', 'glaciar', 'catarata',

  // Transporte
  'coche', 'moto', 'bicicleta', 'autobús', 'tren', 'avión', 'barco', 'helicóptero', 'cohete', 'camión',
  'taxi', 'metro', 'patinete', 'tractor', 'globo', 'submarino', 'ambulancia', 'velero', 'caravana', 'tranvía',
  'autocaravana', 'funicular', 'teleférico', 'monopatín', 'carretilla', 'grúa', 'tanque', 'segway', 'canoa', 'lancha',
  'furgoneta', 'todoterreno', 'carrito', 'triciclo', 'scooter', 'nave', 'transbordador', 'camioneta', 'motocicleta', 'plaza',

  // Profesiones y personajes
  'médico', 'bombero', 'policía', 'profesor', 'cocinero', 'pintor', 'cantante', 'payaso', 'pirata', 'astronauta',
  'futbolista', 'peluquero', 'cartero', 'pescador', 'granjero', 'mago', 'bruja', 'princesa', 'rey', 'reina',
  'vampiro', 'fantasma', 'robot', 'dragón', 'sirena', 'gigante', 'ladrón', 'detective', 'camarero', 'dentista',
  'arquitecto', 'panadero', 'jardinero', 'piloto', 'enfermero', 'abogado', 'ingeniero', 'escritor', 'juez', 'fotógrafo',
  'bombera', 'mecánico', 'programador', 'farmacéutico', 'periodista', 'deportista', 'guía', 'soldado', 'bailarina', 'animador',

  // Deportes y ocio
  'fútbol', 'baloncesto', 'tenis', 'natación', 'ajedrez', 'pelota', 'raqueta', 'portería', 'medalla', 'trofeo',
  'guitarra', 'piano', 'tambor', 'trompeta', 'violín', 'cometa', 'muñeca', 'dado', 'cartas', 'puzle',
  'columpio', 'tobogán', 'piscina', 'tienda de campaña', 'mapa', 'brújula', 'tesoro', 'disfraz', 'fiesta', 'regalo',
  'voleibol', 'rugby', 'béisbol', 'boxeo', 'esquí', 'patinaje', 'esgrima', 'micrófono', 'karaoke', 'bingo',
  'ciclismo', 'senderismo', 'remo', 'surf', 'golf', 'hockey', 'balón', 'bádminton', 'dominó', 'lego',

  // Acciones
  'correr', 'saltar', 'nadar', 'bailar', 'cantar', 'dormir', 'comer', 'beber', 'reír', 'llorar',
  'leer', 'escribir', 'dibujar', 'cocinar', 'conducir', 'volar', 'pescar', 'gritar', 'silbar', 'estornudar',
  'abrazar', 'besar', 'aplaudir', 'barrer', 'lavar', 'peinar', 'patinar', 'escalar', 'bostezar', 'roncar',
  'caminar', 'pensar', 'hablar', 'escuchar', 'mirar', 'tocar', 'aprender', 'enseñar', 'plantar', 'soñar',
  'cortar', 'coser', 'pintar', 'borrar', 'viajar', 'descansar', 'jugar', 'limpiar', 'montar', 'reciclar',

  // Otros
  'cumpleaños', 'navidad', 'verano', 'invierno', 'domingo', 'noche', 'mañana', 'música', 'película', 'foto',
  'dinero', 'corazón', 'sonrisa', 'secreto', 'sueño', 'miedo', 'amigo', 'familia', 'bebé', 'abuelo',
  'alegría', 'tristeza', 'sorpresa', 'amistad', 'paciencia', 'trabajo', 'escuela', 'vacaciones', 'semana', 'mes',
  'hora', 'minuto', 'día', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'unión',
]
