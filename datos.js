/* ==========================================================================
   CONFIGURACIÓN DE PELUQUERÍA RODRIGO PARIS
   Edita solo este archivo cuando quieras cambiar teléfonos, redes sociales,
   horarios, enlaces o precios. No necesitas tocar el código HTML ni CSS.
   ========================================================================== */

const SALON_CONFIG = {
  nombre: "Peluquería Rodrigo Paris",
  subtitulo: "Salón Unisex & Estética",
  eslogan: "Estilo, precisión y cuidado integral en el corazón de Puente Alto.",
  direccion: "Av. Vicepresidente Bernardo Leighton 1236, Puente Alto",
  comuna: "Puente Alto, Región Metropolitana",

  // Teléfonos (usa solo dígitos con código país 56 para WhatsApp, sin + ni espacios)
  telefonoSalonMostrar: "+56 9 9519 3996",
  telefonoSalonHref: "+56995193996",

  // IMPORTANTE: Verifica o actualiza el WhatsApp de Paloma si usa un número distinto al del salón
  whatsappPalomaNumero: "56995193996",
  telefonoPalomaMostrar: "+56 9 9519 3996",

  // Enlace de reservas online de Rodrigo (Bookly actual)
  reservaRodrigoUrl: "https://reserva.peluqueriarodrigo.cl/",

  // Redes sociales (actualiza con tus enlaces exactos de Instagram y Facebook)
  instagramUrl: "https://www.instagram.com/",
  instagramUsuario: "@peluqueriarodrigoparis",
  facebookUrl: "https://www.facebook.com/",

  // Enlaces directos de navegación GPS
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Av.+Vicepresidente+Bernardo+Leighton+1236,+Puente+Alto,+Chile",
  wazeUrl: "https://www.waze.com/es/live-map/directions/cl/region-metropolitana/puente-alto/peluqueria-rodrigo-paris?to=place.ChIJIXT-b_zWYpYRoSgC7JwLu7Q",
  googleMapsEmbedUrl: "https://maps.google.com/maps?q=Av.%20Vicepresidente%20Bernardo%20Leighton%201236,%20Puente%20Alto,%20Chile&t=&z=16&ie=UTF8&iwloc=&output=embed",

  // Horario oficial (días 0=Domingo, 1=Lunes, 2=Martes, 3=Miércoles, 4=Jueves, 5=Viernes, 6=Sábado)
  horariosTexto: [
    { dias: "Martes a Viernes", horas: "09:00 – 17:30" },
    { dias: "Sábado", horas: "08:00 – 17:30" },
    { dias: "Domingo y Lunes", horas: "Cerrado" }
  ],
  horariosReglas: {
    0: null,                     // Domingo: cerrado
    1: null,                     // Lunes: cerrado
    2: { abre: 9.0, cierra: 17.5 },
    3: { abre: 9.0, cierra: 17.5 },
    4: { abre: 9.0, cierra: 17.5 },
    5: { abre: 9.0, cierra: 17.5 },
    6: { abre: 8.0, cierra: 17.5 }
  },

  // Categorías y servicios reales de peluqueriarodrigo.cl
  // especialista: "rodrigo" (abre agenda online) | "paloma" (abre WhatsApp con mensaje automático)
  categorias: [
    {
      id: "cortes",
      nombre: "Cortes y Barba",
      especialista: "rodrigo",
      descripcion: "Cortes unisex, barbería y cuidado capilar con agenda online inmediata.",
      servicios: [
        { nombre: "Corte Varón", precio: "$10.000", detalle: "Corte clásico o moderno con terminaciones prolijas." },
        { nombre: "Corte Dama", precio: "$10.000", detalle: "Asesoría y corte adaptado a tu estilo y tipo de cabello." },
        { nombre: "Corte Niño", precio: "$10.000", detalle: "Atención paciente y cuidadosa para los más pequeños." },
        { nombre: "Barba", precio: "$5.000", detalle: "Perfilado y rebaje de barba con acabado limpio." },
        { nombre: "Corte + Barba", precio: "$13.000", detalle: "Combo completo de corte varón y diseño de barba.", destacado: true },
        { nombre: "Lavado de Cabello", precio: "Consultar", detalle: "Lavado refrescante y preparación capilar." }
      ]
    },
    {
      id: "unas",
      nombre: "Uñas",
      especialista: "paloma",
      descripcion: "Manicura, pedicura y sistemas de larga duración. Reserva directa con Paloma.",
      servicios: [
        { nombre: "Esmaltado Permanente", precio: "Desde $19.000", detalle: "Color brillante y duradero con preparación de cutícula.", destacado: true },
        { nombre: "Esmaltado Permanente con Refuerzo", precio: "Desde $25.000", detalle: "Capa estructural para mayor resistencia en uñas frágiles." },
        { nombre: "Uñas Acrílicas o Polygel", precio: "Desde $32.000", detalle: "Extensión y esculpido personalizado a tu largo ideal." },
        { nombre: "Manicura", precio: "Desde $10.000", detalle: "Limpieza, limado e hidratación profesional de manos." },
        { nombre: "Pedicura", precio: "Desde $20.000", detalle: "Cuidado estético completo para pies suaves y prolijos." },
        { nombre: "Retiro Polygel / Acrílico", precio: "$15.000", detalle: "Retiro seguro cuidando la lámina natural de tu uña." }
      ]
    },
    {
      id: "coloracion",
      nombre: "Coloración",
      especialista: "paloma",
      descripcion: "Técnicas de iluminación y color profesional evaluadas según largo y tono.",
      servicios: [
        { nombre: "Balayage", precio: "Desde $65.000", detalle: "Degradado luminoso y natural de bajo mantenimiento.", destacado: true },
        { nombre: "Color Global", precio: "Desde $27.000", detalle: "Tintura pareja de raíz a puntas con brillo uniforme." },
        { nombre: "Visos", precio: "Desde $45.000", detalle: "Iluminación localizada para dar dimensión y movimiento." },
        { nombre: "Reflejos", precio: "Desde $35.000", detalle: "Destellos sutiles para iluminar el rostro y el cabello." },
        { nombre: "Mechas con Papel", precio: "Desde $55.000", detalle: "Aclarado preciso y controlado para contrastes definidos." },
        { nombre: "Retoque", precio: "$23.000", detalle: "Mantenimiento de crecimiento de raíz." }
      ]
    },
    {
      id: "alisados",
      nombre: "Alisados",
      especialista: "paloma",
      descripcion: "Control de frizz, suavidad extrema y brillo espejo con ácido hialurónico.",
      servicios: [
        { nombre: "Hialurónico 2 Pasos", precio: "Desde $30.000", detalle: "Alisado nutritivo que reduce volumen y frizz.", destacado: true },
        { nombre: "Hialurónico 3 Pasos", precio: "Desde $40.000", detalle: "Tratamiento intensivo con hidratación profunda y sellado." }
      ]
    },
    {
      id: "depilacion",
      nombre: "Depilación",
      especialista: "paloma",
      descripcion: "Depilación prolija y delicada con la piel para rostro y cuerpo.",
      servicios: [
        { nombre: "Rostro Completo", precio: "Desde $15.000", detalle: "Limpieza integral de vello facial." },
        { nombre: "Piernas Completa", precio: "Desde $15.000", detalle: "Depilación completa para una piel suave." },
        { nombre: "Brazos Completos", precio: "Desde $13.000", detalle: "Acabado uniforme en ambos brazos." },
        { nombre: "Rebaje Completo", precio: "Desde $15.000", detalle: "Atención cuidadosa e higiénica." },
        { nombre: "Axilas", precio: "$5.000", detalle: "Rápido, limpio y delicado." },
        { nombre: "Perfilado de Cejas", precio: "$7.000", detalle: "Diseño según la forma natural de tu rostro." }
      ]
    },
    {
      id: "estetica",
      nombre: "Cejas, Pestañas y Facial",
      especialista: "paloma",
      descripcion: "Realza tu mirada y renueva tu piel con tratamientos de estética facial.",
      servicios: [
        { nombre: "Microblading", precio: "$75.000", detalle: "Diseño pelo a pelo semipermanente para cejas definidas." },
        { nombre: "Lifting de Pestañas", precio: "$22.000", detalle: "Curvatura natural desde la raíz sin extensiones.", destacado: true },
        { nombre: "Laminado de Cejas", precio: "$18.000", detalle: "Cejas peinadas, ordenadas y con mayor volumen visual." },
        { nombre: "Extensiones de Pestañas", precio: "Desde $30.000", detalle: "Efecto personalizado para destacar tu mirada." },
        { nombre: "Limpieza Facial", precio: "$27.000", detalle: "Higiene profunda para renovar y luminizar la piel." }
      ]
    }
  ],

  // Galería de trabajos (cuando subas fotos reales a la carpeta img/, solo escribe la ruta en "imagen", ej: "img/balayage.webp")
  galeria: [
    { titulo: "Cortes & Barbería", etiqueta: "Rodrigo", imagen: "", acento: "oscuro" },
    { titulo: "Balayage & Coloración", etiqueta: "Paloma", imagen: "", acento: "dorado" },
    { titulo: "Uñas & Polygel", etiqueta: "Paloma", imagen: "", acento: "arena" },
    { titulo: "Alisado Hialurónico", etiqueta: "Paloma", imagen: "", acento: "oscuro" },
    { titulo: "Cejas & Pestañas", etiqueta: "Paloma", imagen: "", acento: "dorado" },
    { titulo: "Nuestro Salón", etiqueta: "Puente Alto", imagen: "", acento: "arena" }
  ]
};
