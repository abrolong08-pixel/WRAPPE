/* ============================================================
   LOVE WRAPPED 2026 — CONFIGURACIÓN
   Edita SOLO este archivo. Los valores en null se muestran como
   "—" hasta que pongas la cifra real (no se inventa ningún dato).
   ============================================================ */
const CONFIG = {
  nombre: "Nina",
  dedicatoria: "Dedicado por tu mamorcito",
  inicio: "2023-03-10",          // inicio oficial: se calculan años, meses y días solos
  anio: 2026,                     // año de las estadísticas
  musica: "musica/cancion.mp3",   // pon tu canción en la carpeta musica/

  // ---- ESTADÍSTICAS 2026: cambia valor:null por tu número real ----
  stats: [
    { icono: "💋", etiqueta: "besos", pregunta: "¿Cuántos besos nos dimos?", valor: "∞" },
    { icono: "🫂", etiqueta: "abrazos", pregunta: "¿Cuántos abrazos compartimos?", valor: "∞" },
    { icono: "🍷", etiqueta: "citas", pregunta: "¿Cuántas citas tuvimos?", valor: "Varias" },
    { icono: "📸", etiqueta: "fotografías juntos", pregunta: "¿Cuántas fotos nos tomamos?", valor: "+1000" },
    { icono: "🌆", etiqueta: "salidas", pregunta: "¿Cuántas salidas compartimos?", valor: "Muchas" },
    { icono: "💬", etiqueta: "mensajes", pregunta: "¿Cuántos mensajes intercambiamos?", valor: "Incalculables" },
    { icono: "❤️", etiqueta: "te amo", pregunta: "¿Cuántas veces nos dijimos te amo?", valor: "∞" },
    { icono: "🏠", etiqueta: "días juntos", pregunta: "¿Cuántos días llevamos juntos, del 10/03/2023 al 07/12/2026?", valor: 1368 },
    { icono: "🎧", etiqueta: "canciones dedicadas", pregunta: "¿Cuántas canciones nos dedicamos?", valor: "Varias" }
  ],

  // ---- GALERÍA: pon las imágenes en fotos/ y agrega una línea por foto ----
  fotos: [
    { src: "fotos/foto1.jpg", fecha: "", texto: "Una noche de fiesta que quedó guardada para siempre." },
    { src: "fotos/foto2.jpg", fecha: "", texto: "Hasta en el colegio, contigo todo es mejor." },
    { src: "fotos/foto3.jpg", fecha: "", texto: "Abrazados, el mundo se detiene." },
    { src: "fotos/foto4.jpg", fecha: "", texto: "Dos ositos, un solo corazón." },
    { src: "fotos/foto5.jpg", fecha: "", texto: "Mi lugar favorito es donde estás tú." },
    { src: "fotos/foto6.jpg", fecha: "", texto: "Tan cerquita que cabe todo el universo." },
    { src: "fotos/foto7.jpg", fecha: "", texto: "Siempre risas cuando estamos juntos." },
    { src: "fotos/foto8.jpg", fecha: "", texto: "Girasoles para mi persona favorita." },
    { src: "fotos/foto9.jpg", fecha: "", texto: "Contigo hasta los gestos más tontos son un tesoro." },
    { src: "fotos/foto10.jpg", fecha: "", texto: "Brillando juntos, como siempre." },
    { src: "fotos/foto11.jpg", fecha: "", texto: "Mi persona favorita, en mi momento favorito." }
  ],
  destacada: 9,  // número de foto (empezando en 0) para "MI PERSONA FAVORITA..."

  // ---- TOP DE RECUERDOS: completa título, fecha (AAAA-MM-DD), texto y foto ----
  top: [
    { etiqueta: "Nuestra fotografía más especial", titulo: "Una noche dorada", fecha: "", texto: "Tú, yo y una torta dorada. Una de esas fotos que no se quieren perder nunca.", foto: "fotos/foto1.jpg" },
    { etiqueta: "Nuestro mes más bonito", titulo: "El mes de los girasoles", fecha: "", texto: "Flores amarillas, tu sonrisa y yo feliz a tu lado.", foto: "fotos/foto8.jpg" },
    { etiqueta: "Nuestra salida más memorable", titulo: "Abrazados en el shopping", fecha: "", texto: "Un abrazo por detrás, una foto en el espejo y el recuerdo perfecto.", foto: "fotos/foto3.jpg" },
    { etiqueta: "Nuestro día favorito", titulo: "Un día cualquiera contigo", fecha: "", texto: "Con uniforme, entre clases y risas: cualquier día contigo es el favorito.", foto: "fotos/foto11.jpg" },
    { etiqueta: "Nuestro recuerdo más divertido", titulo: "Lazitos y risas", fecha: "", texto: "Filtros, caritas y carcajadas. Contigo todo se vuelve juego.", foto: "fotos/foto7.jpg" },
    { etiqueta: "El momento que volvería a repetir", titulo: "Pegaditos", fecha: "", texto: "Sin prisa, sin nada más. Solo tú, yo y este instante.", foto: "fotos/foto6.jpg" }
  ],

  // ---- LÍNEA DE TIEMPO 2023 → 2026: agrega los acontecimientos que quieras ----
  historia: [
    { fecha: "2023-03-10", titulo: "Empezó todo", texto: "El día en que nuestra historia se hizo oficial.", foto: "" },
    { fecha: "2023", titulo: "Los primeros recuerdos", texto: "Entre clases y recreos, empezamos a guardar nuestras primeras fotos.", foto: "fotos/foto2.jpg" },
    { fecha: "2023", titulo: "Compañeros de todo", texto: "Del colegio a todos lados: siempre juntos, siempre sonriendo.", foto: "fotos/foto11.jpg" },
    { fecha: "2024", titulo: "Tardes de sofá", texto: "Planes tranquilos, tu cabecita en mi hombro y nada más que pedir.", foto: "fotos/foto5.jpg" },
    { fecha: "2024", titulo: "Más cerquita", texto: "Cada vez más cómplices, cada vez más nosotros.", foto: "fotos/foto6.jpg" },
    { fecha: "2024", titulo: "Risas con lacitos", texto: "Filtros, caritas y carcajadas que valen oro.", foto: "fotos/foto7.jpg" },
    { fecha: "2025", titulo: "Una noche de gala", texto: "Una fiesta, una torta dorada y tú, preciosa como siempre.", foto: "fotos/foto1.jpg" },
    { fecha: "2025", titulo: "Dos ositos", texto: "Un solo corazón en dos ositos.", foto: "fotos/foto4.jpg" },
    { fecha: "2026", titulo: "Girasoles", texto: "Flores amarillas para la persona que ilumina todo.", foto: "fotos/foto8.jpg" },
    { fecha: "2026", titulo: "De paseo contigo", texto: "Cada salida a tu lado se convierte en un recuerdo.", foto: "fotos/foto9.jpg" },
    { fecha: "2026", titulo: "Abrazados", texto: "En medio de todo, tu abrazo es mi lugar favorito.", foto: "fotos/foto3.jpg" },
    { fecha: "2026", titulo: "Brillando juntos", texto: "Un año más escribiendo nuestra historia.", foto: "fotos/foto10.jpg" }
  ],

  // ---- CARTAS ----
  cartas: [
    { titulo: "Para la niña que hace especial mi universo", texto:
`Mi Nina, mi cachetoncita preciosa:

Hay personas que llegan y le cambian el color a todo. Tú llegaste el 10 de marzo de 2023 y mi universo empezó a girar alrededor de tu risa.

Me encanta lo hermosa que eres, pero me enamora más lo que hay detrás: tu esfuerzo, tus horas de estudio, tus ganas de ser mejor sin dejar de ser dulce con todos. Verte luchar por tus sueños es una de las cosas más bonitas que me ha dado la vida.

Gracias por ser mi calma, mi estrellita y mi lunita favorita. Estoy tan orgulloso de ti, osita preciosa, que a veces no me alcanzan las palabras.

Tu mamorcito` },
    { titulo: "Si alguna vez dudas de lo increíble que eres", texto:
`Amor mío:

Si estás leyendo esto, quizá hoy pesa un poco más el cansancio o la duda. Quiero que sepas que lo que sientes hoy no define lo que eres.

Mírate: has sostenido tus estudios con disciplina, has seguido aunque estabas agotada y has sido hermosa por dentro y por fuera incluso cuando tú no lo veías. Nada de eso es casualidad: es tu esfuerzo y tu corazón.

No tienes que ser perfecta para ser extraordinaria. Eres suficiente, eres valiente y eres capaz de todo lo que te propongas. Y cuando no puedas creerlo tú, créelo por mí: yo lo creo con todo mi ser.

Respira, lunita. Estoy contigo. Siempre.

Tu mamorcito` },
    { titulo: "Una última canción para ti", texto:
`Nina, mi estrellita:

Si nuestra historia fuera un álbum, tú serías cada canción que no quiero saltar. Algunas suenan a risas, otras a abrazos largos, y todas llevan tu nombre.

Gracias por cada foto, por cada mensaje, por cada día de este camino que empezó en 2023 y que quiero seguir escribiendo contigo. Gracias por dejarme ver cómo creces, cómo te esfuerzas y cómo brillas. Verte avanzar es mi mayor orgullo.

Esta es la última canción de tu Wrapped, pero no de nosotros. Faltan miles de melodías por escribir, y quiero que las bailemos todas juntos.

Con todo mi amor, tu mamorcito ❤️` }
  ],

  final: "LAS ESTADÍSTICAS CAMBIAN, LAS FOTOGRAFÍAS SE ACUMULAN Y LOS AÑOS PASAN, PERO HAY ALGO QUE NO CAMBIARÍA: VOLVERÍA A ELEGIRTE"
};
