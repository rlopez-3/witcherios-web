import { Blog } from "./blog"; // Ajusta la ruta a la ubicación de tus tipos

export const mockBlogs: Blog[] = [
  {
    id: "clx89a1b2000008l07y9d3f1a",
    title:
      "Guía para iniciarse en el Tarot: El significado de los Arcanos Mayores",
    slug: "guia-iniciacion-tarot-arcanos-mayores",
    excerpt:
      "Descubre cómo empezar a interpretar los 22 Arcanos Mayores y conecta con el simbolismo profundo de cada carta.",
    content: `
      <h2>Introducción al Tarot</h2>
      <p>El Tarot no es solo una herramienta de adivinación, sino un espejo del subconsciente que nos ayuda a reflexionar sobre nuestro camino.</p>
      <h3>El Loco (0): El inicio del viaje</h3>
      <p>Representa el punto cero, la fe ciega, los nuevos comienzos y la disposición a saltar al vacío sin miedo.</p>
      <p><strong>Consejo de lectura:</strong> No te aprendas las cartas de memoria; observa las imágenes y nota qué emoción despiertan en ti primero.</p>
    `,
    coverImage:
      "https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=1200&q=80",
    category: "Tarot",
    status: "published",
    createdAt: "2026-09-15T10:30:00.000Z",
    updatedAt: "2026-09-15T10:30:00.000Z",
  },
  {
    id: "clx89a1b2000108l04k2m9p8q",
    title: "Propiedades mágicas y medicinales de la Lavanda en la Herbolaria",
    slug: "propiedades-magicas-lavanda-herbolaria",
    excerpt:
      "Aprende a utilizar la lavanda en infusiones, baños de florecimiento y saumos para purificar tu energía.",
    content: `
      <h2>La Lavanda: Aliada del bienestar y la paz espiritual</h2>
      <p>Desde la antigüedad, la lavanda ha sido una de las plantas más versátiles tanto en la medicina tradicional como en la Herbolaria sagrada.</p>
      <ul>
        <li><strong>Purificación energética:</strong> Ideal para quemar en saumos y limpiar espacios cargados.</li>
        <li><strong>Relajación profunda:</strong> Una infusión antes de dormir calma el sistema nervioso.</li>
        <li><strong>Protección personal:</strong> Llevar un ramo seco protege el campo áurico.</li>
      </ul>
    `,
    coverImage:
      "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?auto=format&fit=crop&w=1200&q=80",
    category: "Herbolaria",
    status: "published",
    createdAt: "2026-09-28T14:15:00.000Z",
    updatedAt: "2026-10-01T09:00:00.000Z",
  },
  {
    id: "clx89a1b2000208l01n5v7x3z",
    title: "Ritual de Luna Llena: Limpieza y recarga de cristales",
    slug: "ritual-luna-llena-limpieza-cristales",
    excerpt:
      "Paso a paso para aprovechar el clímax del ciclo lunar y potenciar la energía de tus minerales.",
    content: `
      <h2>Aprovecha la luz de la Luna Llena</h2>
      <p>La fase de Luna Llena es el momento de mayor intensidad energética del mes, perfecta para limpiar e intencionar tus cuarzos y cristales.</p>
      <h3>Pasos para el ritual:</h3>
      <ol>
        <li>Limpia físicamente tus cristales con un paño suave.</li>
        <li>Pásalos por el humo de un saumo de salvia o copal.</li>
        <li>Déjalos bajo la luz lunar durante la noche (retíralos antes del sol intenso si son fotosensibles como la amatista).</li>
      </ol>
      <p><em>Nota: Recuerda que minerales como la selenita no deben mojarse.</em></p>
    `,
    coverImage:
      "https://images.unsplash.com/photo-1532693322450-2cb5c511067d?auto=format&fit=crop&w=1200&q=80",
    category: "Rituales",
    status: "draft",
    createdAt: "2026-10-05T18:45:00.000Z",
    updatedAt: "2026-10-06T11:20:00.000Z",
  },
];
