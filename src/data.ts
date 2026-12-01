// ─────────────────────────────────────────────────────────────
//  TODO el contenido del portafolio vive aquí.
//  Para cambiar un texto, un proyecto o un certificado, edita
//  este archivo; no hace falta tocar los componentes.
//  Las imágenes y PDF están en /public y se usan con asset().
// ─────────────────────────────────────────────────────────────

export const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

const REPO = 'https://github.com/Gabrielattie25/Portafolio/blob/main'

export const perfil = {
  nombre: 'Gabriel',
  apellidos: 'Attie Bucay',
  universidad: 'Universidad Iberoamericana',
  ciudad: 'Ciudad de México',
  carrera: 'Ingeniería en Inteligencia Artificial',
  semestre: 'Primer semestre · Otoño 2026',
  areas: [
    'Inteligencia Artificial',
    'Automatización industrial',
    'Ciencia de datos',
    'Optimización de procesos',
  ],
  frase:
    'Me interesa usar la inteligencia artificial para que las fábricas funcionen mejor: inventarios más precisos, procesos más rápidos y programas realmente útiles.',
  foto: asset('img/foto-gabrielattie.jpg'),
  correo: 'gabattie10@gmail.com',
  github: 'https://github.com/Gabrielattie25',
  githubUsuario: 'Gabrielattie25',
}

export type Captura = { src: string; alt: string }
export type Enlace = { label: string; href: string; tipo: 'sitio' | 'codigo' | 'pdf' }
export type Ejercicio = {
  titulo: string
  problema: string
  pasos: string[]
  codigo: string
  archivo: string
  enlace: string
}
export type Proyecto = {
  id: string
  titulo: string
  subtitulo: string
  materia: string
  equipo: string
  anio: string
  descripcion: string
  detalles: string[]
  tecnologias: string[]
  enlaces: Enlace[]
  capturas?: Captura[]
  documento?: { titulo: string; paginas: string; src: string }
  resolucion?: Ejercicio[]
}

export const proyectoDestacado: Proyecto = {
  id: 'aromatica',
  titulo: 'Aromatica',
  subtitulo: 'Recomendador de perfumes a partir de recuerdos',
  materia: 'Lógica Matemática y Matemáticas Discretas',
  equipo: 'Jorge Velázquez de León, Gabriel Attie y Nathan Marcos',
  anio: 'Noviembre 2026',
  descripcion:
    'Escribes un recuerdo, un lugar o una sensación —«playa, sexy, piña y atardecer»— y Aromatica recomienda perfumes reales, explicando qué notas del perfume responden a cada palabra.',
  detalles: [
    'Programado en Python, sin inteligencia artificial ni APIs dentro del programa.',
    'Un diccionario interno traduce las palabras a notas y acordes de perfume.',
    'Una base propia de 136,213 perfumes se filtra como un embudo: cada palabra descarta los que no cumplen.',
    'Aplica lógica proposicional, cuantificadores, conjuntos, relaciones y funciones.',
  ],
  tecnologias: ['Python', 'Lógica y conjuntos', 'Pyodide', 'GitHub Pages', 'LaTeX'],
  enlaces: [
    { label: 'Probar la app', href: 'https://jorgevlpg.github.io/proyecto-logica/', tipo: 'sitio' },
    { label: 'Código en GitHub', href: 'https://github.com/jorgevlpg/proyecto-logica', tipo: 'codigo' },
    { label: 'Documentación completa', href: asset('files/aromatica-documentacion-completa.pdf'), tipo: 'pdf' },
  ],
  capturas: [
    { src: asset('img/aromatica-portada.jpg'), alt: 'Portada de la documentación de Aromatica' },
    { src: asset('img/aromatica-logica.jpg'), alt: 'Compuerta lógica AND y leyes de De Morgan aplicadas al filtro' },
    { src: asset('img/aromatica-conjuntos.jpg'), alt: 'Grafo de conceptos y conteo de combinaciones' },
    { src: asset('img/aromatica-ajuste.jpg'), alt: 'Fórmulas de ajuste y puntaje de cada perfume' },
  ],
  documento: {
    titulo: 'Aromatica — documento final',
    paginas: '14 páginas',
    src: asset('files/aromatica-documento-final.pdf'),
  },
}

const CALLES = `${REPO}/public/files/calles-cdmx.c`

export const otrosProyectos: Proyecto[] = [
  {
    id: 'calles',
    titulo: 'Calles CDMX',
    subtitulo: 'Sistema para decidir qué calles reparar primero',
    materia: 'Fundamentos de Programación',
    equipo: 'Gabriel Attie Bucay',
    anio: '2026',
    descripcion:
      'En la CDMX no todas las colonias reciben la misma atención cuando se trata de reparar baches. Este programa en C propone una forma objetiva y transparente de decidir qué calles se reparan primero, con la misma fórmula para todas.',
    detalles: [
      'Catálogo de 10 calles reales de la CDMX.',
      'El usuario, como inspector, captura deterioro, daños y días de espera de cada calle.',
      'Calcula un índice de prioridad y ordena de la más urgente a la menos urgente.',
      'Simula el reparto de un presupuesto limitado y muestra resumen y estadísticas.',
    ],
    tecnologias: ['C', 'stdio.h', 'Arreglos', 'Funciones', 'Ordenamiento burbuja'],
    enlaces: [
      { label: 'Ver código', href: CALLES, tipo: 'codigo' },
      { label: 'Documento (PDF)', href: asset('files/proyecto-calles-cdmx.pdf'), tipo: 'pdf' },
    ],
    resolucion: [
      {
        titulo: 'Calcular qué tan urgente es cada calle',
        problema:
          'Hacía falta un número que comparara calles distintas con la misma regla, sin importar la colonia.',
        pasos: [
          'Los días de espera se convierten a un nivel de 1 a 10 con una escala por rangos (hasta 15 días = 1, más de 200 = 10).',
          'La prioridad suma deterioro ×3, daños ×2 y nivel de espera ×3.',
          'Deterioro y espera pesan más porque son las señales más directas de urgencia; daños pesa menos para no contar dos veces el mismo problema.',
        ],
        codigo: `int nivelPorDias(int dias) {
    if (dias <= 15) {
        return 1;
    } else if (dias <= 30) {
        return 3;
    } else if (dias <= 60) {
        return 5;
    } else if (dias <= 120) {
        return 7;
    } else if (dias <= 200) {
        return 9;
    } else {
        return 10;
    }
}

float calcularPrioridad(int det, int danos, int nivel) {
    return det * 3 + danos * 2 + nivel * 3;
}`,
        archivo: 'calles-cdmx.c · líneas 207–225',
        enlace: `${CALLES}#L207-L225`,
      },
      {
        titulo: 'Ordenar las calles de mayor a menor prioridad',
        problema:
          'Las 10 calles debían quedar ordenadas, y al moverlas no se podían separar sus datos (nombre, colonia, deterioro, costo…).',
        pasos: [
          'Implementé un ordenamiento burbuja: compara cada par de calles vecinas y las intercambia si la de abajo tiene más prioridad.',
          'Cada pasada deja la calle menos urgente al final, por eso el ciclo interno se acorta en cada vuelta.',
          'La función intercambiarCalles mueve juntos todos los arreglos de esa calle para que nunca se mezclen los datos.',
        ],
        codigo: `void ordenarPorPrioridad(void) {
    int i, j;

    for (i = 0; i < MAX_CALLES - 1; i++) {
        for (j = 0; j < MAX_CALLES - 1 - i; j++) {
            if (prioridad[j] < prioridad[j + 1]) {
                intercambiarCalles(j, j + 1);
            }
        }
    }
}`,
        archivo: 'calles-cdmx.c · líneas 274–284',
        enlace: `${CALLES}#L274-L284`,
      },
      {
        titulo: 'Repartir un presupuesto que no alcanza para todo',
        problema:
          'Con dinero limitado había que decidir qué calles sí se reparan, sin detenerse en la primera que no alcanzara.',
        pasos: [
          'Recorre las calles ya ordenadas, de la más urgente a la menos urgente.',
          'Si el dinero restante cubre el costo, la marca como reparada y descuenta el gasto.',
          'Si no alcanza, la marca como pendiente y sigue revisando las siguientes, por si alguna más barata sí cabe.',
        ],
        codigo: `for (i = 0; i < MAX_CALLES; i++) {
    if (presupuestoRestante >= costo[i]) {
        reparada[i] = 1;
        presupuestoRestante = presupuestoRestante - costo[i];
        gastoTotal = gastoTotal + costo[i];
        /* ... imprime REPARADA ... */
    } else {
        reparada[i] = 0;
        /* ... imprime PENDIENTE ... */
    }
}`,
        archivo: 'calles-cdmx.c · líneas 394–408',
        enlace: `${CALLES}#L394-L408`,
      },
      {
        titulo: 'Que el programa no truene con datos incorrectos',
        problema:
          'Si el usuario escribía letras en lugar de números, scanf fallaba y el menú se volvía loco.',
        pasos: [
          'leerEntero repite la lectura mientras scanf no logre leer un número.',
          'Limpia lo que quedó escrito en la entrada antes de volver a pedir el dato.',
          'Además, cada captura revisa su rango (1 a 10, 0 a 365 días) y vuelve a preguntar si no se cumple.',
        ],
        codigo: `int leerEntero(void) {
    int valor;

    while (scanf("%d", &valor) != 1) {
        while (getchar() != '\\n')
            ;
        printf("Eso no es un numero, intenta de nuevo: ");
    }

    return valor;
}`,
        archivo: 'calles-cdmx.c · líneas 62–72',
        enlace: `${CALLES}#L62-L72`,
      },
    ],
  },
]

export const documentos = [
  {
    titulo: 'Aromatica — documento final',
    detalle: 'Versión corta · 14 páginas',
    src: asset('files/aromatica-documento-final.pdf'),
  },
  {
    titulo: 'Calles CDMX — documento del proyecto',
    detalle: 'Fundamentos de Programación',
    src: asset('files/proyecto-calles-cdmx.pdf'),
  },
]

export const certificados = [
  {
    titulo: 'Networking Fundamentals',
    emisor: 'Akamai Technical Academy · Coursera',
    fecha: '27 de octubre de 2026',
    descripcion:
      'Fundamentos de redes de computadoras: cómo se comunican los dispositivos y cómo viaja la información por internet.',
    imagen: asset('img/akamai.png'),
    verificar: 'https://coursera.org/verify/ILKL7RB36AKV',
  },
]

export const sobreMi = {
  titular:
    'Estudio Ingeniería en Inteligencia Artificial porque quiero construir sistemas que resuelvan problemas reales, no solo demos.',
  parrafo:
    'Soy estudiante de primer semestre en la Universidad Iberoamericana. Me interesa aplicar la inteligencia artificial en la industria, especialmente en fábricas: sistemas de inventario, automatización y programas que hagan los procesos más rápidos, útiles y eficientes. Fuera de la escuela me gustan los perfumes, la música house, el ping pong y los coches deportivos.',
  cifras: [
    { valor: 2, sufijo: '', etiqueta: 'Proyectos publicados' },
    { valor: 1, sufijo: '', etiqueta: 'Certificación' },
    { valor: 136213, sufijo: '', etiqueta: 'Perfumes en la base de Aromatica' },
  ],
  trayectoria: [
    { fecha: 'Otoño 2026', titulo: 'Ingeniería en Inteligencia Artificial', lugar: 'Universidad Iberoamericana' },
    { fecha: 'Oct 2026', titulo: 'Networking Fundamentals', lugar: 'Akamai Technical Academy · Coursera' },
    { fecha: '2026', titulo: 'Sistema de prioridad de calles (C)', lugar: 'Fundamentos de Programación' },
    { fecha: 'Nov 2026', titulo: 'Aromatica, proyecto en equipo', lugar: 'Lógica Matemática y Matemáticas Discretas' },
  ],
  herramientas: ['C', 'Python', 'Git y GitHub', 'Google Colab', 'LaTeX · Overleaf', 'Markdown', 'Emacs', 'SymPy'],
}

export const secciones = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'certificados', label: 'Certificados' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'contacto', label: 'Contacto' },
]
