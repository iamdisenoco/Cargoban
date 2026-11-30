/**
 * Contenido del sitio Cargoban.
 *
 * FUENTES:
 * - Brief de Jon (17/09/2026): operador logístico y portuario, +50 años, Urabá y Santa Marta.
 * - Piezas de Instagram de Cargoban entregadas por Jon (carrusel "Nuestros servicios", 5 láminas).
 *   De ahí salen los servicios de carga y los tipos de carga: son datos REALES de la empresa.
 *
 * Lo marcado PROVISIONAL espera confirmación de Cargoban. Ver ESTADO.md.
 */

export const empresa = {
  nombre: 'Cargoban',
  lema: 'Operador logístico y portuario',
  anios: 50,
  sedes: ['Urabá', 'Santa Marta'],
  // PROVISIONAL: datos de contacto pendientes de Cargoban.
  telefono: '',
  correo: '',
  // WhatsApp de la burbuja y del botón de Contacto: línea «Costos Cargoban» (Jon, 25/09).
  whatsapp: {
    numero: '573245794431',
    visible: '+57 324 579 4431',
    mensaje: 'Hola, quiero información sobre una operación con Cargoban.',
  },
  instagram: 'https://www.instagram.com/cargobanoperador/',
};

/** Enlace de WhatsApp con el mensaje inicial ya escrito. */
export const enlaceWhatsapp = `https://wa.me/${empresa.whatsapp.numero}?text=${encodeURIComponent(empresa.whatsapp.mensaje)}`;

/**
 * Clientes, en el orden de la imagen que envió Jon (02/10). Logos recortados de esa
 * imagen: si Cargoban entrega los originales en buena resolución, se reemplazan en
 * `public/clientes/` con el mismo nombre. Puerto Antioquia va como cliente con
 * autorización expresa de Jon (02/10).
 */
export const clientes: { nombre: string; logo?: string }[] = [
  { nombre: 'Puerto de Santa Marta', logo: '/clientes/puerto-santa-marta.webp' },
  { nombre: 'Puerto Antioquia', logo: '/clientes/puerto-antioquia.webp' },
  { nombre: 'SMITCO', logo: '/clientes/smitco.webp' },
  { nombre: 'Uniban', logo: '/clientes/uniban.webp' },
  { nombre: 'Greenland', logo: '/clientes/greenland.webp' },
  { nombre: 'Turbaduana', logo: '/clientes/turbaduana.webp' },
  { nombre: 'LBH Group Colombia', logo: '/clientes/lbh.webp' },
  { nombre: 'Del Monte', logo: '/clientes/del-monte.webp' },
  { nombre: 'Tropical Banana Co.', logo: '/clientes/tropical.webp' },
  { nombre: 'Banafrut', logo: '/clientes/banafrut.webp' },
  { nombre: 'Cordarién', logo: '/clientes/cordarien.webp' },
  { nombre: 'Olinsa', logo: '/clientes/olinsa.webp' },
  { nombre: 'Simbacol', logo: '/clientes/simbacol.webp' },
  { nombre: 'Transmares', logo: '/clientes/transmares.webp' },
];

/**
 * Certificaciones, debajo de Clientes (Jon, 02/10). Cada una abre su certificado en PDF
 * en una pestaña nueva; el archivo va en `public/certificados/` y aquí su ruta.
 * PDF vigentes entregados por Jon (23/10): BASC COLSMR00081-1-7, vigente hasta el
 * 12/02/2027; ISO 9001 SC-2000253 de ICONTEC, ciclo vigente hasta el 21/12/2028.
 * Al renovarse, se reemplaza el archivo con el mismo nombre. Si `pdf` queda vacío, la
 * tarjeta dice que el certificado está por publicarse en vez de enlazar uno vencido.
 * No se muestran fechas aquí: cambian con cada renovación y quedarían desactualizadas.
 */
export const certificaciones: { sigla: string; nombre: string; emisor: string; pdf: string }[] = [
  {
    sigla: 'BASC',
    nombre: 'Sistema de Gestión en Seguridad',
    emisor: 'World BASC Organization',
    pdf: '/certificados/cargoban-basc.pdf',
  },
  {
    sigla: 'ISO 9001:2015',
    nombre: 'Sistema de Gestión de Calidad',
    emisor: 'ICONTEC · IQNet',
    pdf: '/certificados/cargoban-iso-9001.pdf',
  },
];

/**
 * La sección de clientes solo existe si hay clientes que mostrar.
 * Una sección vacía con una nota de trabajo interno es peor que no tenerla.
 */
export const navegacion = [
  { etiqueta: 'Nosotros', href: '#nosotros' },
  { etiqueta: 'Servicios', href: '#servicios' },
  ...(clientes.length > 0 ? [{ etiqueta: 'Clientes', href: '#clientes' }] : []),
  // «Fundación» en vez de «Sostenibilidad» (Jon, 26/11).
  { etiqueta: 'Fundación', href: '#fundacion' },
  { etiqueta: 'Contacto', href: '#contacto' },
];

/**
 * Servicios. Los de "Carga" vienen de la lámina 3/5 del carrusel de Instagram.
 * Los de operación portuaria y alquiler son PROVISIONALES: Cargoban debe confirmarlos.
 */
export const servicios = [
  {
    numero: '01',
    titulo: 'Operaciones portuarias',
    // Texto de Cargoban (08/10).
    resumen: 'Trinca, destrinca y manipulación de carga a bordo y en muelle.',
    detalle:
      'Operamos directamente en muelle con personal propio y procedimientos establecidos, cuidando la carga en cada movimiento entre el buque y el patio.',
    // Lista según el brochure de Cargoban, lámina «Operación en buque» (Jon, 12/10).
    items: [
      'Cargue y descargue de carga general y contenedores',
      'Estiba y desestiba en bodega y cubierta de buque',
      'Trincado y destrincado',
      'Izaje de equipos',
      'Movimiento de tapas de cubierta',
      'Movimiento de vehículos en buques Ro‑Ro',
      'Tarja y trazabilidad de carga',
      'Apoyo en inspecciones de autoridades',
    ],
    provisional: true,
  },
  {
    numero: '02',
    titulo: 'Logística extraportuaria',
    resumen: 'Todo lo que pasa con la carga una vez sale del puerto.',
    detalle:
      'Movemos, guardamos y preparamos la carga fuera del terminal, con control y trazabilidad de punta a punta.',
    // Fuente: lámina 3/5 del carrusel de Instagram de Cargoban.
    items: [
      'Transporte terrestre',
      'Almacenaje',
      'Consolidación',
      'Desconsolidación',
      'Distribución, reempaque y etiquetado',
    ],
    provisional: false,
  },
  {
    numero: '03',
    // Bodegaje agregado por Jon (23/10).
    titulo: 'Almacenamiento y bodegaje',
    resumen: 'Bodegaje de carga en Urabá.',
    detalle:
      'Guardamos, preparamos y movemos la carga bajo cubierta o en patio, con inventario, control y trazabilidad en cada etapa, desde la recepción hasta el despacho.',
    // Lista del brochure de Cargoban, lámina de bodegaje (Jon, 30/11).
    items: [
      'Almacenamiento bajo cubierta',
      'Crossdocking de carga',
      'Consolidación de carga',
      'Desconsolidación de carga',
      'Packing de carga',
      'Picking de carga',
      'Etiquetado de carga',
      'Paletizado de carga',
      'Inventario de carga',
      'Transporte de carga',
      'Almacenamiento en patio',
      'Suministro de insumos',
      'Pesaje de carga',
      'Carrozado/carpado y descarrozado/descarpado',
    ],
    provisional: false,
  },
  {
    numero: '04',
    titulo: 'Alquiler de equipos',
    resumen: 'Equipos disponibles para apoyar la operación.',
    detalle:
      'Ponemos a disposición contenedores y los equipos necesarios para el manejo de carga, con operarios cuando se requiere.',
    // PROVISIONAL: inventario real de equipos por confirmar.
    // Contenedores agregados por Jon (12/10).
    items: ['Contenedores', 'Montacargas', 'Transpaletas', 'Equipos de apoyo a la operación'],
    provisional: true,
  },
  {
    // Brochure de Cargoban, lámina «Contenedores» (Jon, 12/10).
    numero: '05',
    titulo: 'Servicios a contenedores',
    resumen: 'Cuidado del contenedor antes, durante y después de la operación.',
    detalle:
      'Revisamos, preparamos y movemos cada contenedor con el equipo adecuado, y lo dejamos inspeccionado, limpio y en condiciones para su siguiente viaje.',
    items: [
      'Enganche e izaje',
      'Revisión previa de equipos de cargue',
      'Inspección y monitoreo',
      'Lavado',
      'Reparación',
      'Inspecciones de calidad',
    ],
    provisional: false,
  },
];

/**
 * Tecnología e innovación. Brochure de Cargoban (Jon, 12/10). Faltan los enlaces de
 * Google Play y App Store: cuando Cargoban los entregue, van en `tiendas`.
 */
export const tecnologia = {
  texto:
    'Desarrollamos y aplicamos soluciones tecnológicas para mejorar procesos y reducir tiempos en labores operativas y administrativas, con reportes en línea y exactitud en la información.',
  apps: [
    { nombre: 'Quality Web', funcion: 'Supervisión de reportes de calidad' },
    { nombre: 'Cargo Web', funcion: 'Control de operación logística y recursos' },
    { nombre: 'Cargo Quality', funcion: 'Calidad en empacadora' },
    { nombre: 'Quality Field', funcion: 'Calidad en campo y cultivo' },
    { nombre: 'Check Box', funcion: 'Control de trazabilidad' },
  ],
  tiendas: { googlePlay: '', appStore: '' },
};

/** Tipos de carga. Fuente: lámina 3/5 del carrusel de Instagram de Cargoban. */
export const tiposDeCarga = [
  'Refrigerados',
  'Congelados',
  'Perecederos',
  'Sacos',
  'Carga sobredimensionada',
  'Maquinaria',
  'Vehículos',
  'Granel',
];

/**
 * ¿Por qué elegirnos? Lista «Nos diferencia» del brochure de Cargoban (Jon, 23/10).
 * Reemplaza las cuatro razones anteriores, incluida «Presencia en dos puertos».
 */
/** Ícono de cada razón (dibujos en src/components/iconos/Razon.astro). */
export type IconoRazon =
  | 'experiencia'
  | 'innovacion'
  | 'rendimiento'
  | 'legal'
  | 'sst'
  | 'costos'
  | 'adaptacion'
  | 'personal';

export const razones: { icono: IconoRazon; titulo: string; texto?: string }[] = [
  { icono: 'experiencia', titulo: `Más de ${empresa.anios} años de experiencia` },
  { icono: 'innovacion', titulo: 'Innovación en procesos' },
  { icono: 'rendimiento', titulo: 'Alto rendimiento operativo' },
  { icono: 'legal', titulo: 'Cumplimiento legal' },
  { icono: 'sst', titulo: 'Sistema de Gestión SST' },
  { icono: 'costos', titulo: 'Costos competitivos' },
  { icono: 'adaptacion', titulo: 'Adaptación a las necesidades del cliente' },
  { icono: 'personal', titulo: 'Personal altamente capacitado' },
];

/** Valores de Cargoban. Fuente: brochure, lámina «Valores» (Jon, 23/10). */
export const valores = [
  {
    nombre: 'Integridad',
    texto: 'Cumplimos a cabalidad con los procesos en los que trabajamos, de manera ética, respetuosa y transparente.',
  },
  {
    nombre: 'Compromiso',
    texto: 'Trabajamos con motivación, análisis permanente y pasión, brindando credibilidad en nuestros servicios.',
  },
  {
    nombre: 'Responsabilidad',
    texto: 'Brindamos un servicio oportuno, con calidad, seguridad y entrega a tiempo.',
  },
];

/**
 * Cifras de la sección Nosotros, que cuentan hacia arriba al entrar en pantalla.
 * Fuente: Jon (25/09/2026). PROVISIONAL hasta que Cargoban las confirme por escrito.
 */
export const cifras = [
  { prefijo: '+', valor: 50, texto: 'años de experiencia' },
  { prefijo: '+', valor: 50000, texto: 'contenedores movilizados' },
  { prefijo: '', valor: 250000, texto: 'cajas movilizadas' },
];

/**
 * Fundación Cargoban (sección Fundación de la portada). El texto y las líneas de acción, con su
 * página cada una, están en src/data/fundacion.ts.
 */
export const fundacion = {
  nombre: 'Fundación Cargoban',
  desde: 2006,
  // Textos y líneas de acción en src/data/fundacion.ts (Jon, 26/11).
};

/**
 * Fondo de empleados de Cargoban. Fuente: presentación corporativa que envió Jon (25/09).
 */
export const fondecar = {
  nombre: 'FONDECAR',
  beneficios: [
    'Ahorro',
    'Créditos de vivienda y/o vehículo',
    'Torneos deportivos',
    'Ayuda social',
    'Bonos y subsidios escolares',
  ],
};

/** PROVISIONAL: direcciones y teléfonos pendientes de Cargoban. */
export const sedes: {
  ciudad: string;
  region: string;
  direccion: string[];
  telefono: string;
  celular: string;
}[] = [
  // Datos de la papelería de Cargoban que envió Jon (25/09).
  {
    ciudad: 'Apartadó',
    region: 'Antioquia',
    direccion: ['Calle 100 No. 103-27', 'Barrio Ortiz'],
    telefono: '(604) 524 7028',
    celular: '+57 317 585 2899',
  },
  {
    ciudad: 'Santa Marta',
    region: 'Magdalena',
    direccion: ['Calle 24 No. 3-99, Of. 603 y 701', 'Edificio Banco de Bogotá'],
    telefono: '(605) 431 9861',
    celular: '+57 312 775 8504',
  },
  {
    ciudad: 'Medellín',
    region: 'Antioquia',
    direccion: ['Calle 4 Sur No. 43A-195, Of. 243', 'Centro Ejecutivo'],
    telefono: '(604) 540 3261',
    celular: '+57 316 740 7225',
  },
];

/** Para enlaces tel:, sin espacios ni paréntesis. */
// Los fijos se escriben sin indicativo, (604) 524 7028; para que marquen también desde
// fuera de Colombia, el enlace tel: lleva siempre +57.
export const numeroMarcable = (n: string) => {
  const digitos = n.replace(/[^+\d]/g, '');
  return digitos.startsWith('+') ? digitos : `+57${digitos}`;
};
