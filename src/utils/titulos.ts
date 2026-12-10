// Títulos de las secciones del sitio, editables por Marketing en
// ERP → Gestor de Contenido → Configuración del sitio (claves `titulo_*`).
//
// El texto de aquí es el valor por defecto: se usa mientras carga
// /api/public/site-media o si la clave no existe o está vacía.
// Para agregar un título nuevo, agrégalo aquí y en la migración del backend
// que da de alta las claves `titulo_*` en site_settings.
export const TITULOS_DEFAULT = {
  // Inicio
  titulo_inicio_melaminas: 'Melaminas',
  titulo_inicio_pisos: 'Pisos',
  titulo_inicio_por_que_elegir: '¿Por qué elegir Barroca?',
  // Nosotros
  titulo_nosotros: 'Nosotros',
  titulo_nosotros_mision: 'Misión',
  titulo_nosotros_vision: 'Visión',
  titulo_nosotros_historia: 'Historia de la Marca',
  titulo_nosotros_trayectoria: 'Nuestra Trayectoria',
  titulo_nosotros_quienes_somos: 'Quiénes Somos',
  titulo_nosotros_certificaciones: 'Certificaciones',
  // Catálogo
  titulo_catalogo: 'Catálogo',
  titulo_no_encuentras_producto: '¿No encuentras lo que buscas?',
  // Sucursales
  titulo_sucursales: 'Nuestras Sucursales',
  titulo_sucursales_contacto: '¿Quieres que te contactemos?',
  titulo_sucursales_muestrario: 'Adquirir Muestrario',
  // Distribuidores
  titulo_distribuidores: 'Encuentra Barroca cerca de ti',
  titulo_distribuidores_unete: '¿Quieres ser distribuidor?',
  // Servicios
  titulo_servicios: 'Nuestros Servicios',
  titulo_servicios_videos: 'Mira cómo trabajamos',
  titulo_servicios_tiempos: 'Tiempos de Entrega',
  titulo_servicios_cobertura: 'Zona de Cobertura',
  titulo_servicios_proximos: '+ Servicios que vienen',
  // Agendar
  titulo_agendar: 'Agenda tu visita o llamada',
  // Proyectos
  titulo_proyectos: 'Proyectos & Comunidad',
  titulo_proyectos_comentarios: 'Comentarios de Clientes',
  titulo_proyectos_tutoriales: 'Tutoriales',
  // Barroca Bot
  titulo_barroca_bot: 'Barroca Bot',
  // Carrito
  titulo_carrito: 'Carrito',
  // Pie de página
  titulo_footer_contacto: 'Contacto',
  titulo_footer_siguenos: 'Síguenos',
  titulo_footer_newsletter: 'Mantente al día',
} as const

export type TituloKey = keyof typeof TITULOS_DEFAULT
