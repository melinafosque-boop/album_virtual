/**
 * Panel del docente — Álbum Infantil
 * Editá las figuritas y las sumas acá.
 * respuesta = número correcto (solo el resultado)
 */
const figuritas = [
  // ── FÚTBOL ──
  {
    id: 1,
    nombre: "Messi",
    categoria: "Futbol",
    pregunta: "1 + 1 = ?",
    respuesta: "2",
    descripcion: "Lionel Messi es el mejor jugador del mundo.",
    dato: "Messi ganó la Copa del Mundo en 2022.",
    rareza: "Legendaria",
    imagen: "img/messi.jpg",
    emoji: "⭐"
  },
  {
    id: 2,
    nombre: "Pelota de Fútbol",
    categoria: "Futbol",
    pregunta: "1 + 2 = ?",
    respuesta: "3",
    descripcion: "Con la pelota jugamos al fútbol.",
    dato: "Un partido dura 90 minutos.",
    rareza: "Comun",
    imagen: "img/pelota_de_furbol.jpg",
    emoji: "⚽"
  },
  {
    id: 3,
    nombre: "Selección Argentina",
    categoria: "Futbol",
    pregunta: "2 + 1 = ?",
    respuesta: "3",
    descripcion: "La Scaloneta es la selección de Argentina.",
    dato: "Ganaron 3 Copas del Mundo.",
    rareza: "Legendaria",
    imagen: "img/seleccion_argentina.jpg",
    emoji: "🏆"
  },
  {
    id: 4,
    nombre: "VAR",
    categoria: "Futbol",
    pregunta: "2 + 2 = ?",
    respuesta: "4",
    descripcion: "El VAR ayuda a los árbitros con cámaras.",
    dato: "VAR significa Videoarbitraje.",
    rareza: "Rara",
    imagen: "img/Var.jpg",
    emoji: "📹"
  },
  {
    id: 5,
    nombre: "Di María",
    categoria: "Futbol",
    pregunta: "1 + 3 = ?",
    respuesta: "4",
    descripcion: "Ángel Di María es un crack argentino.",
    dato: "Metió un gol en la final del Mundial 2022.",
    rareza: "Epica",
    imagen: null,
    emoji: "🪽"
  },
  {
    id: 6,
    nombre: "Lautaro Martínez",
    categoria: "Futbol",
    pregunta: "2 + 3 = ?",
    respuesta: "5",
    descripcion: "Lautaro es goleador de la selección.",
    dato: "Juega en el Inter de Italia.",
    rareza: "Rara",
    imagen: null,
    emoji: "🎯"
  },
  {
    id: 7,
    nombre: "Dibu Martínez",
    categoria: "Futbol",
    pregunta: "3 + 2 = ?",
    respuesta: "5",
    descripcion: "Emiliano Martínez es el arquero campeón del mundo.",
    dato: "Lo apodan El Dibu.",
    rareza: "Epica",
    imagen: null,
    emoji: "🧤"
  },
  {
    id: 8,
    nombre: "Enzo Fernández",
    categoria: "Futbol",
    pregunta: "3 + 3 = ?",
    respuesta: "6",
    descripcion: "Enzo es mediocampista de la selección.",
    dato: "Fue el mejor jugador joven del Mundial 2022.",
    rareza: "Rara",
    imagen: null,
    emoji: "💪"
  },
  {
    id: 9,
    nombre: "Julián Álvarez",
    categoria: "Futbol",
    pregunta: "4 + 2 = ?",
    respuesta: "6",
    descripcion: "Julián es delantero y hace muchos goles.",
    dato: "Juega en el Manchester City.",
    rareza: "Rara",
    imagen: null,
    emoji: "🕷️"
  },
  {
    id: 10,
    nombre: "CPU",
    categoria: "Tecnologia",
    pregunta: "2 + 3 = ?",
    respuesta: "5",
    descripcion: "La CPU es el cerebro de la computadora.",
    dato: "Hace que todo funcione rápido.",
    rareza: "Rara",
    imagen: "img/CPU.jpg",
    emoji: "🧠"
  },

  // ── ARGENTINA ──
  {
    id: 11,
    nombre: "Bandera Argentina",
    categoria: "Argentina",
    pregunta: "1 + 4 = ?",
    respuesta: "5",
    descripcion: "La bandera es celeste y blanca con un sol.",
    dato: "El sol se llama Sol de Mayo.",
    rareza: "Epica",
    imagen: "img/bandera_argentina.jpg",
    emoji: "🇦🇷"
  },
  {
    id: 12,
    nombre: "Maradona",
    categoria: "Argentina",
    pregunta: "2 + 4 = ?",
    respuesta: "6",
    descripcion: "Diego Maradona fue un genio del fútbol.",
    dato: "Metió el famoso Gol del Siglo.",
    rareza: "Legendaria",
    imagen: null,
    emoji: "🔟"
  },
  {
    id: 13,
    nombre: "Obelisco",
    categoria: "Argentina",
    pregunta: "3 + 4 = ?",
    respuesta: "7",
    descripcion: "El Obelisco está en la ciudad de Buenos Aires.",
    dato: "Cuando ganamos el Mundial, todos festejaron ahí.",
    rareza: "Rara",
    imagen: null,
    emoji: "🗼"
  },
  {
    id: 14,
    nombre: "Asado",
    categoria: "Argentina",
    pregunta: "2 + 5 = ?",
    respuesta: "7",
    descripcion: "El asado es la comida favorita de los argentinos.",
    dato: "Se cocina a la parrilla con carbón.",
    rareza: "Comun",
    imagen: null,
    emoji: "🥩"
  },
  {
    id: 15,
    nombre: "Impresora",
    categoria: "Tecnologia",
    pregunta: "1 + 4 = ?",
    respuesta: "5",
    descripcion: "La impresora pasa lo de la pantalla al papel.",
    dato: "Sirve para imprimir fotos y dibujos.",
    rareza: "Comun",
    imagen: null,
    emoji: "🖨️"
  },

  // ── ANIMALES ──
  {
    id: 16,
    nombre: "Perro",
    categoria: "Animales",
    pregunta: "3 + 5 = ?",
    respuesta: "8",
    descripcion: "El perro es el mejor amigo del hombre.",
    dato: "Los perros son muy leales.",
    rareza: "Comun",
    imagen: null,
    emoji: "🐶"
  },
  {
    id: 17,
    nombre: "Gato",
    categoria: "Animales",
    pregunta: "4 + 4 = ?",
    respuesta: "8",
    descripcion: "Los gatos son tiernos y juguetones.",
    dato: "Les encanta dormir mucho.",
    rareza: "Comun",
    imagen: null,
    emoji: "🐱"
  },
  {
    id: 18,
    nombre: "León",
    categoria: "Animales",
    pregunta: "5 + 3 = ?",
    respuesta: "8",
    descripcion: "El león es el rey de la selva.",
    dato: "Tiene una melena grande.",
    rareza: "Rara",
    imagen: null,
    emoji: "🦁"
  },
  {
    id: 19,
    nombre: "Delfín",
    categoria: "Animales",
    pregunta: "6 + 2 = ?",
    respuesta: "8",
    descripcion: "Los delfines son muy inteligentes.",
    dato: "Viven en el mar y saltan en el agua.",
    rareza: "Rara",
    imagen: null,
    emoji: "🐬"
  },
  {
    id: 20,
    nombre: "Mariposa",
    categoria: "Animales",
    pregunta: "1 + 7 = ?",
    respuesta: "8",
    descripcion: "Las mariposas tienen alas de colores.",
    dato: "Antes eran orugas.",
    rareza: "Comun",
    imagen: null,
    emoji: "🦋"
  },

  // ── TECNOLOGÍA ──
  {
    id: 21,
    nombre: "Monitor",
    categoria: "Tecnologia",
    pregunta: "1 + 1 = ?",
    respuesta: "2",
    descripcion: "Con el monitor vemos todo en la pantalla.",
    dato: "Sirve para ver videos, juegos y fotos.",
    rareza: "Comun",
    imagen: "img/monitor.jpg",
    emoji: "🖥️"
  },
  {
    id: 22,
    nombre: "Teclado",
    categoria: "Tecnologia",
    pregunta: "1 + 2 = ?",
    respuesta: "3",
    descripcion: "Con el teclado escribimos letras y números.",
    dato: "Tiene muchas teclas de colores.",
    rareza: "Comun",
    imagen: "img/teclado.png",
    emoji: "⌨️"
  },
  {
    id: 23,
    nombre: "Mouse",
    categoria: "Tecnologia",
    pregunta: "2 + 1 = ?",
    respuesta: "3",
    descripcion: "El mouse movemos con la mano para hacer clic.",
    dato: "También se le dice ratón.",
    rareza: "Comun",
    imagen: "img/mouse.jpg",
    emoji: "🖱️"
  },
  {
    id: 24,
    nombre: "PC Completa",
    categoria: "Tecnologia",
    pregunta: "2 + 2 = ?",
    respuesta: "4",
    descripcion: "Una PC tiene monitor, teclado, mouse y CPU.",
    dato: "Es la computadora de escritorio.",
    rareza: "Rara",
    imagen: "img/pc_completa.jpg",
    emoji: "💻"
  },
  {
    id: 25,
    nombre: "Laptop",
    categoria: "Tecnologia",
    pregunta: "1 + 3 = ?",
    respuesta: "4",
    descripcion: "La laptop es una computadora que podemos llevar.",
    dato: "Tiene teclado y pantalla juntos.",
    rareza: "Rara",
    imagen: "img/laptop.jpg",
    emoji: "💻"
  },
  {
    id: 26,
    nombre: "Copa del Mundo",
    categoria: "Futbol",
    pregunta: "5 + 5 = ?",
    respuesta: "10",
    descripcion: "La copa más importante del fútbol.",
    dato: "Argentina la ganó en 2022.",
    rareza: "Legendaria",
    imagen: null,
    emoji: "🏆"
  },
  {
    id: 27,
    nombre: "Gol",
    categoria: "Futbol",
    pregunta: "8 + 2 = ?",
    respuesta: "10",
    descripcion: "Cuando la pelota entra al arco, ¡es un gol!",
    dato: "Gritamos ¡GOL! cuando nuestro equipo anota.",
    rareza: "Comun",
    imagen: null,
    emoji: "⚽"
  },
  {
    id: 28,
    nombre: "Cancha",
    categoria: "Futbol",
    pregunta: "7 + 3 = ?",
    respuesta: "10",
    descripcion: "En la cancha se juega al fútbol.",
    dato: "Tiene césped verde y arcos en los extremos.",
    rareza: "Comun",
    imagen: null,
    emoji: "🏟️"
  },
  {
    id: 29,
    nombre: "Camiseta Albiceleste",
    categoria: "Argentina",
    pregunta: "4 + 6 = ?",
    respuesta: "10",
    descripcion: "La camiseta de Argentina es celeste y blanca.",
    dato: "Tiene el número 10 de Messi.",
    rareza: "Epica",
    imagen: null,
    emoji: "👕"
  },
  {
    id: 30,
    nombre: "Scaloneta",
    categoria: "Futbol",
    pregunta: "9 + 1 = ?",
    respuesta: "10",
    descripcion: "Así le decimos cariñosamente a la selección.",
    dato: "El DT es Lionel Scaloni.",
    rareza: "Legendaria",
    imagen: null,
    emoji: "🇦🇷"
  }
];

const categorias = [...new Set(figuritas.map(f => f.categoria))];

const nombresCategoria = {
  Futbol: "⚽ Fútbol",
  Argentina: "🇦🇷 Argentina",
  Tecnologia: "💻 Tecnología",
  Animales: "🐾 Animales"
};

const coloresRareza = {
  Comun: "#4CAF50",
  Rara: "#2196F3",
  Epica: "#9C27B0",
  Legendaria: "#FF9800"
};
