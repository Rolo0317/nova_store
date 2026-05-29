export type InventoryStatus = 'in_stock' | 'low_stock' | 'out_of_stock'
export type ProductBadge = 'new' | 'sale' | 'hot' | 'limited'

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  longDescription: string
  price: number
  originalPrice?: number
  category: string
  images: string[]
  rating: { average: number; count: number }
  inventory: { status: InventoryStatus; quantity: number }
  variants: Array<{
    type: string
    label: string
    options: Array<{ label: string; value: string; available: boolean }>
  }>
  badge?: ProductBadge
  tags: string[]
  relatedIds: string[]
  createdAt: string
}

// loremflickr returns real Flickr photos matching the keyword.
// The `lock` parameter makes the URL deterministic (same image every request).
const img = (keyword: string, lock: number, w = 600, h = 600) =>
  `https://loremflickr.com/${w}/${h}/${keyword}?lock=${lock}`

export const products: Product[] = [
  // ── ELECTRÓNICA ──────────────────────────────────────────────────────
  {
    id: 'p-001',
    name: 'Laptop UltraSlim Pro 15"',
    slug: 'laptop-ultraslim-pro-15',
    description: 'Potencia profesional en un chasis increíblemente delgado.',
    longDescription:
      'La Laptop UltraSlim Pro combina un procesador de última generación con una batería de larga duración y una pantalla OLED de alta resolución. Perfecta para profesionales que necesitan rendimiento sin sacrificar portabilidad. Su carcasa de aluminio mecanizado CNC la hace robusta y elegante al mismo tiempo.',
    price: 3499000,
    originalPrice: 3999000,
    category: 'electronica',
    images: [img('laptop,computer', 1), img('laptop,keyboard', 2), img('notebook,ultrabook', 3)],
    rating: { average: 4.7, count: 238 },
    inventory: { status: 'in_stock', quantity: 15 },
    variants: [
      {
        type: 'storage',
        label: 'Almacenamiento',
        options: [
          { label: '256 GB', value: '256gb', available: true },
          { label: '512 GB', value: '512gb', available: true },
          { label: '1 TB', value: '1tb', available: false },
        ],
      },
      {
        type: 'color',
        label: 'Color',
        options: [
          { label: 'Space Gray', value: 'space-gray', available: true },
          { label: 'Silver', value: 'silver', available: true },
        ],
      },
    ],
    badge: 'sale',
    tags: ['laptop', 'ultrabook', 'productividad'],
    relatedIds: ['p-002', 'p-003', 'p-004'],
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'p-002',
    name: 'Auriculares Noise Pro X',
    slug: 'auriculares-noise-pro-x',
    description: 'Cancelación activa de ruido de nivel profesional.',
    longDescription:
      'Sumérgete en tu música con los Noise Pro X. Su sistema ANC de tercera generación elimina hasta el 95% del ruido ambiental. Con 30 horas de batería y carga rápida (10 min = 3 horas), nunca te quedarás sin música. Los almohadillas de memory foam hacen que el uso prolongado sea cómodo.',
    price: 549000,
    originalPrice: 649000,
    category: 'electronica',
    images: [img('headphones,audio', 4), img('wireless,headphones', 5), img('headphones,music', 6)],
    rating: { average: 4.5, count: 512 },
    inventory: { status: 'in_stock', quantity: 42 },
    variants: [
      {
        type: 'color',
        label: 'Color',
        options: [
          { label: 'Negro', value: 'negro', available: true },
          { label: 'Blanco', value: 'blanco', available: true },
          { label: 'Midnight Blue', value: 'blue', available: false },
        ],
      },
    ],
    badge: 'hot',
    tags: ['audio', 'auriculares', 'anc'],
    relatedIds: ['p-001', 'p-003', 'p-005'],
    createdAt: '2024-02-10T00:00:00Z',
  },
  {
    id: 'p-003',
    name: 'Smartwatch Vita Series 4',
    slug: 'smartwatch-vita-series-4',
    description: 'Tu compañero de salud y productividad en la muñeca.',
    longDescription:
      'El Vita Series 4 monitoriza frecuencia cardíaca, SpO2, estrés y sueño en tiempo real. Con GPS integrado, seguimiento de más de 50 deportes y resistencia al agua 5ATM. La pantalla AMOLED siempre activa es legible incluso bajo el sol directo.',
    price: 899000,
    category: 'electronica',
    images: [img('smartwatch,wrist', 7), img('fitness,tracker', 8), img('smart,watch', 9)],
    rating: { average: 4.3, count: 189 },
    inventory: { status: 'low_stock', quantity: 5 },
    variants: [
      {
        type: 'size',
        label: 'Tamaño',
        options: [
          { label: '41 mm', value: '41mm', available: true },
          { label: '45 mm', value: '45mm', available: true },
        ],
      },
      {
        type: 'color',
        label: 'Correa',
        options: [
          { label: 'Negro', value: 'negro', available: true },
          { label: 'Starlight', value: 'starlight', available: false },
        ],
      },
    ],
    badge: 'limited',
    tags: ['smartwatch', 'salud', 'fitness'],
    relatedIds: ['p-001', 'p-002', 'p-004'],
    createdAt: '2024-03-01T00:00:00Z',
  },
  {
    id: 'p-004',
    name: 'Teclado Mecánico TacType 65%',
    slug: 'teclado-mecanico-tactype-65',
    description: 'Switches de primera línea, RGB por tecla, layout compacto.',
    longDescription:
      'El TacType 65% ofrece switches óptico-mecánicos con actuation de 1.5mm para máxima velocidad de respuesta. La placa flotante amortigua el sonido y mejora la experiencia de escritura. Compatible con Windows y macOS, con software de configuración RGB y remapeo de teclas.',
    price: 349000,
    category: 'electronica',
    images: [img('mechanical,keyboard', 10), img('gaming,keyboard', 11), img('keyboard,rgb', 12)],
    rating: { average: 4.8, count: 345 },
    inventory: { status: 'in_stock', quantity: 30 },
    variants: [
      {
        type: 'color',
        label: 'Switch',
        options: [
          { label: 'Red (lineal)', value: 'red', available: true },
          { label: 'Brown (táctil)', value: 'brown', available: true },
          { label: 'Blue (clicky)', value: 'blue', available: true },
        ],
      },
    ],
    badge: 'new',
    tags: ['teclado', 'mecanico', 'gaming', 'productividad'],
    relatedIds: ['p-001', 'p-005', 'p-006'],
    createdAt: '2024-04-20T00:00:00Z',
  },
  {
    id: 'p-005',
    name: 'Monitor ProColor 27" 4K',
    slug: 'monitor-procolor-27-4k',
    description: 'Panel IPS 4K HDR con cobertura sRGB del 99%.',
    longDescription:
      'Diseñado para creativos exigentes, el ProColor 27" ofrece un panel IPS de 27 pulgadas con resolución 3840x2160 y HDR 400. Su cobertura del 99% del espacio de color sRGB y Delta E < 2 garantiza que los colores en pantalla coincidan exactamente con la impresión. Incluye calibración de fábrica certificada.',
    price: 1899000,
    originalPrice: 2199000,
    category: 'electronica',
    images: [img('computer,monitor', 13), img('screen,display', 14), img('4k,monitor', 15)],
    rating: { average: 4.6, count: 97 },
    inventory: { status: 'in_stock', quantity: 8 },
    variants: [],
    badge: 'sale',
    tags: ['monitor', '4k', 'diseño', 'hdr'],
    relatedIds: ['p-001', 'p-004', 'p-006'],
    createdAt: '2024-01-30T00:00:00Z',
  },
  {
    id: 'p-006',
    name: 'Cámara Web StreamCam 4K',
    slug: 'camara-web-streamcam-4k',
    description: 'Transmisiones y videollamadas en 4K@30fps.',
    longDescription:
      'La StreamCam 4K utiliza un sensor de 1/2.8" con apertura f/2.0 para capturar imágenes nítidas incluso con poca luz. Su autoenfoque AI detecta y sigue tu rostro automáticamente. El micrófono dual con reducción de ruido garantiza audio cristalino sin accesorios adicionales.',
    price: 449000,
    category: 'electronica',
    images: [img('webcam,camera', 16), img('video,camera', 17), img('streaming,setup', 18)],
    rating: { average: 4.2, count: 63 },
    inventory: { status: 'out_of_stock', quantity: 0 },
    variants: [],
    badge: undefined,
    tags: ['camara', 'streaming', 'videollamadas'],
    relatedIds: ['p-001', 'p-002', 'p-005'],
    createdAt: '2024-02-28T00:00:00Z',
  },
  {
    id: 'p-007',
    name: 'Tablet ArtPad 11"',
    slug: 'tablet-artpad-11',
    description: 'La tablet perfecta para ilustradores y diseñadores.',
    longDescription:
      'Con su pantalla AMOLED de 11" y el stylus incluido de 4096 niveles de presión, la ArtPad está hecha para crear. Soporta conexión a monitores externos hasta 2K y cuenta con 8 GB de RAM para manejar proyectos complejos en Procreate y aplicaciones de diseño.',
    price: 1299000,
    originalPrice: 1499000,
    category: 'electronica',
    images: [img('tablet,drawing', 19), img('digital,tablet', 20), img('ipad,stylus', 21)],
    rating: { average: 4.4, count: 154 },
    inventory: { status: 'low_stock', quantity: 3 },
    variants: [
      {
        type: 'storage',
        label: 'Almacenamiento',
        options: [
          { label: '128 GB', value: '128gb', available: true },
          { label: '256 GB', value: '256gb', available: false },
        ],
      },
    ],
    badge: 'sale',
    tags: ['tablet', 'diseño', 'arte', 'stylus'],
    relatedIds: ['p-001', 'p-003', 'p-004'],
    createdAt: '2024-03-15T00:00:00Z',
  },
  {
    id: 'p-008',
    name: 'Altavoz Portable SoundWave+',
    slug: 'altavoz-portable-soundwave',
    description: 'Sonido 360° resistente al agua con 20h de batería.',
    longDescription:
      'El SoundWave+ cuenta con dos drivers de alta excursión y un radiador pasivo que reproduce bajos profundos sorprendentes para su tamaño. Con certificación IPX7, puedes llevarlo a la piscina o la playa sin preocupaciones. La carga inalámbrica hace que mantenerlo cargado sea más fácil que nunca.',
    price: 299000,
    category: 'electronica',
    images: [img('bluetooth,speaker', 22), img('portable,speaker', 23), img('wireless,audio', 24)],
    rating: { average: 4.5, count: 421 },
    inventory: { status: 'in_stock', quantity: 60 },
    variants: [
      {
        type: 'color',
        label: 'Color',
        options: [
          { label: 'Negro', value: 'negro', available: true },
          { label: 'Verde', value: 'verde', available: true },
          { label: 'Coral', value: 'coral', available: true },
        ],
      },
    ],
    badge: 'hot',
    tags: ['audio', 'bluetooth', 'portatil', 'impermeable'],
    relatedIds: ['p-002', 'p-006', 'p-007'],
    createdAt: '2024-04-01T00:00:00Z',
  },

  // ── ROPA ──────────────────────────────────────────────────────────────
  {
    id: 'p-009',
    name: 'Sudadera Urban Fleece',
    slug: 'sudadera-urban-fleece',
    description: 'Algodón orgánico premium con corte oversized moderno.',
    longDescription:
      'Confeccionada con 80% algodón orgánico certificado GOTS y 20% poliéster reciclado, la Urban Fleece combina sostenibilidad con comodidad. Su corte oversized y los puños acanalados la hacen versátil para el día a día. Disponible en 5 colores de temporada.',
    price: 189000,
    originalPrice: 229000,
    category: 'ropa',
    images: [img('hoodie,fashion', 25), img('sweatshirt,streetwear', 26), img('urban,hoodie', 27)],
    rating: { average: 4.6, count: 203 },
    inventory: { status: 'in_stock', quantity: 45 },
    variants: [
      {
        type: 'size',
        label: 'Talla',
        options: [
          { label: 'XS', value: 'xs', available: true },
          { label: 'S', value: 's', available: true },
          { label: 'M', value: 'm', available: true },
          { label: 'L', value: 'l', available: true },
          { label: 'XL', value: 'xl', available: false },
        ],
      },
      {
        type: 'color',
        label: 'Color',
        options: [
          { label: 'Gris', value: 'gris', available: true },
          { label: 'Negro', value: 'negro', available: true },
          { label: 'Crema', value: 'crema', available: true },
        ],
      },
    ],
    badge: 'sale',
    tags: ['sudadera', 'streetwear', 'algodón orgánico'],
    relatedIds: ['p-010', 'p-011', 'p-012'],
    createdAt: '2024-02-05T00:00:00Z',
  },
  {
    id: 'p-010',
    name: 'Jeans Slim Fit Auténtico',
    slug: 'jeans-slim-fit-autentico',
    description: 'Denim japonés 12oz con stretch cómodo y corte moderno.',
    longDescription:
      'Fabricados con denim selvavertical japonés de 12oz con 2% elastano para movilidad perfecta. El tratamiento de lavado stone-wash da un aspecto envejecido natural y auténtico. Bolsillos reforzados con remaches de cobre y costuras en contraste marcan la calidad en cada detalle.',
    price: 249000,
    category: 'ropa',
    images: [img('jeans,denim', 28), img('blue,jeans', 29), img('fashion,pants', 30)],
    rating: { average: 4.4, count: 178 },
    inventory: { status: 'in_stock', quantity: 38 },
    variants: [
      {
        type: 'size',
        label: 'Talla',
        options: [
          { label: '28', value: '28', available: true },
          { label: '30', value: '30', available: true },
          { label: '32', value: '32', available: true },
          { label: '34', value: '34', available: false },
          { label: '36', value: '36', available: true },
        ],
      },
    ],
    badge: undefined,
    tags: ['jeans', 'denim', 'slim fit'],
    relatedIds: ['p-009', 'p-011', 'p-015'],
    createdAt: '2024-01-20T00:00:00Z',
  },
  {
    id: 'p-011',
    name: 'Chaqueta Bomber Classic',
    slug: 'chaqueta-bomber-classic',
    description: 'Nylon repelente al agua con forro de microvelvet.',
    longDescription:
      'La Bomber Classic reinterpreta el clásico militar con materiales técnicos modernos. El exterior de nylon 100D repelente al agua y el forro de microvelvet crean el equilibrio perfecto entre protección y confort. Bolsillos con cremallera YKK y puños elastizados completan el diseño.',
    price: 359000,
    originalPrice: 420000,
    category: 'ropa',
    images: [img('bomber,jacket', 31), img('fashion,jacket', 32), img('outerwear,coat', 33)],
    rating: { average: 4.7, count: 124 },
    inventory: { status: 'low_stock', quantity: 6 },
    variants: [
      {
        type: 'size',
        label: 'Talla',
        options: [
          { label: 'S', value: 's', available: true },
          { label: 'M', value: 'm', available: true },
          { label: 'L', value: 'l', available: false },
          { label: 'XL', value: 'xl', available: true },
        ],
      },
      {
        type: 'color',
        label: 'Color',
        options: [
          { label: 'Negro', value: 'negro', available: true },
          { label: 'Oliva', value: 'oliva', available: true },
        ],
      },
    ],
    badge: 'sale',
    tags: ['chaqueta', 'bomber', 'outerwear'],
    relatedIds: ['p-009', 'p-010', 'p-012'],
    createdAt: '2024-03-10T00:00:00Z',
  },
  {
    id: 'p-012',
    name: 'Camiseta Essential Pack x3',
    slug: 'camiseta-essential-pack-x3',
    description: 'Pack de 3 camisetas básicas de algodón supima.',
    longDescription:
      'El pack esencial que toda persona necesita. Tres camisetas de cuello redondo confeccionadas en algodón Supima peinado de 180g/m2, suave al tacto y con excelente retención de forma tras el lavado. Disponibles en blanco, negro y gris.',
    price: 129000,
    category: 'ropa',
    images: [img('tshirt,cotton', 34), img('white,shirt', 35), img('basic,tshirt', 36)],
    rating: { average: 4.5, count: 567 },
    inventory: { status: 'in_stock', quantity: 100 },
    variants: [
      {
        type: 'size',
        label: 'Talla',
        options: [
          { label: 'S', value: 's', available: true },
          { label: 'M', value: 'm', available: true },
          { label: 'L', value: 'l', available: true },
          { label: 'XL', value: 'xl', available: true },
        ],
      },
    ],
    badge: 'hot',
    tags: ['camiseta', 'basico', 'pack', 'algodon'],
    relatedIds: ['p-009', 'p-010', 'p-013'],
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'p-013',
    name: 'Zapatillas Runner X2',
    slug: 'zapatillas-runner-x2',
    description: 'Amortiguación reactiva para running de alto rendimiento.',
    longDescription:
      'La suela de espuma reactiva TPU del Runner X2 devuelve el 85% de la energía de cada zancada. El upper de malla knit 3D es transpirable y se adapta a la forma del pie. La entresuela con tecnología de air bag lateral absorbe impactos sin perder responsiveness.',
    price: 429000,
    originalPrice: 499000,
    category: 'ropa',
    images: [img('running,shoes', 37), img('sneakers,sport', 38), img('athletic,shoes', 39)],
    rating: { average: 4.6, count: 289 },
    inventory: { status: 'in_stock', quantity: 24 },
    variants: [
      {
        type: 'size',
        label: 'Talla',
        options: [
          { label: '39', value: '39', available: true },
          { label: '40', value: '40', available: true },
          { label: '41', value: '41', available: true },
          { label: '42', value: '42', available: true },
          { label: '43', value: '43', available: false },
          { label: '44', value: '44', available: true },
        ],
      },
      {
        type: 'color',
        label: 'Color',
        options: [
          { label: 'Blanco/Rojo', value: 'blanco-rojo', available: true },
          { label: 'Negro/Lima', value: 'negro-lima', available: true },
        ],
      },
    ],
    badge: 'sale',
    tags: ['zapatillas', 'running', 'deporte'],
    relatedIds: ['p-017', 'p-018', 'p-009'],
    createdAt: '2024-02-20T00:00:00Z',
  },
  {
    id: 'p-014',
    name: 'Pantalón Cargo Técnico',
    slug: 'pantalon-cargo-tecnico',
    description: 'Ripstop ligero con múltiples bolsillos funcionales.',
    longDescription:
      'Fabricado en nylon ripstop de 70D tratado DWR, el Cargo Técnico pesa solo 280g y repele la lluvia ligera. Sus 8 bolsillos estratégicamente ubicados, incluidos dos bolsillos con cierre, ofrecen organización sin comprometer la movilidad. Ideal para aventuras urbanas o outdoor.',
    price: 289000,
    category: 'ropa',
    images: [img('cargo,pants', 40), img('outdoor,trousers', 41), img('technical,pants', 42)],
    rating: { average: 4.3, count: 92 },
    inventory: { status: 'in_stock', quantity: 18 },
    variants: [
      {
        type: 'size',
        label: 'Talla',
        options: [
          { label: 'S', value: 's', available: true },
          { label: 'M', value: 'm', available: true },
          { label: 'L', value: 'l', available: true },
          { label: 'XL', value: 'xl', available: true },
        ],
      },
      {
        type: 'color',
        label: 'Color',
        options: [
          { label: 'Oliva', value: 'oliva', available: true },
          { label: 'Negro', value: 'negro', available: true },
          { label: 'Beige', value: 'beige', available: false },
        ],
      },
    ],
    badge: 'new',
    tags: ['pantalon', 'cargo', 'outdoor', 'tecnico'],
    relatedIds: ['p-009', 'p-010', 'p-013'],
    createdAt: '2024-05-01T00:00:00Z',
  },
  {
    id: 'p-015',
    name: 'Vestido Linen Flow',
    slug: 'vestido-linen-flow',
    description: 'Lino europeo, corte midi, perfecto para días cálidos.',
    longDescription:
      'El Vestido Linen Flow está confeccionado en lino 100% europeo de alta calidad que mejora con cada lavado. Su corte midi con escote cuadrado y manga abullonada lo hacen versátil: va igual de bien en brunch de fin de semana que en reunión informal de trabajo.',
    price: 219000,
    category: 'ropa',
    images: [img('summer,dress', 43), img('linen,dress', 44), img('fashion,dress', 45)],
    rating: { average: 4.8, count: 312 },
    inventory: { status: 'in_stock', quantity: 22 },
    variants: [
      {
        type: 'size',
        label: 'Talla',
        options: [
          { label: 'XS', value: 'xs', available: true },
          { label: 'S', value: 's', available: true },
          { label: 'M', value: 'm', available: true },
          { label: 'L', value: 'l', available: true },
        ],
      },
      {
        type: 'color',
        label: 'Color',
        options: [
          { label: 'Arena', value: 'arena', available: true },
          { label: 'Terracota', value: 'terracota', available: true },
          { label: 'Azul Cielo', value: 'azul-cielo', available: true },
        ],
      },
    ],
    badge: 'hot',
    tags: ['vestido', 'lino', 'verano', 'casual'],
    relatedIds: ['p-009', 'p-012', 'p-014'],
    createdAt: '2024-04-15T00:00:00Z',
  },

  // ── HOGAR ─────────────────────────────────────────────────────────────
  {
    id: 'p-016',
    name: 'Lámpara Arco Minimal',
    slug: 'lampara-arco-minimal',
    description: 'Iluminación ambiental con dimmer táctil y 3 temperaturas.',
    longDescription:
      'La Lámpara Arco Minimal es un elemento de diseño escandinavo que transforma cualquier rincón. Su estructura de acero inoxidable mate incluye dimmer táctil con 5 niveles de intensidad y 3 temperaturas de color (2700K, 4000K, 6500K). Compatible con bombillas LED E27.',
    price: 389000,
    originalPrice: 459000,
    category: 'hogar',
    images: [img('floor,lamp', 46), img('interior,lighting', 47), img('home,lamp', 48)],
    rating: { average: 4.4, count: 87 },
    inventory: { status: 'in_stock', quantity: 12 },
    variants: [
      {
        type: 'color',
        label: 'Acabado',
        options: [
          { label: 'Blanco Mate', value: 'blanco', available: true },
          { label: 'Negro Mate', value: 'negro', available: true },
          { label: 'Dorado', value: 'dorado', available: false },
        ],
      },
    ],
    badge: 'sale',
    tags: ['lampara', 'diseño', 'escandinavo', 'iluminacion'],
    relatedIds: ['p-017', 'p-018', 'p-019'],
    createdAt: '2024-02-14T00:00:00Z',
  },
  {
    id: 'p-017',
    name: 'Set Cuchillos Chef Damascus 5pz',
    slug: 'set-cuchillos-chef-damascus',
    description: 'Acero VG-10 con 67 capas, mango de pakkawood.',
    longDescription:
      'Cada cuchillo del set Damascus es forjado manualmente por artesanos en Sakai, Japón. El núcleo de acero VG-10 de alta dureza (62 HRC) rodeado de 67 capas de acero damasco garantiza un filo excepcional y durabilidad superior. Los mangos de pakkawood ofrecen agarre seguro y aspecto premium.',
    price: 899000,
    category: 'hogar',
    images: [img('chef,knife', 49), img('kitchen,knives', 50), img('cooking,knife', 51)],
    rating: { average: 4.9, count: 156 },
    inventory: { status: 'in_stock', quantity: 9 },
    variants: [],
    badge: 'hot',
    tags: ['cuchillos', 'cocina', 'chef', 'japones'],
    relatedIds: ['p-016', 'p-018', 'p-021'],
    createdAt: '2024-03-05T00:00:00Z',
  },
  {
    id: 'p-018',
    name: 'Silla Ergonómica FlowBack',
    slug: 'silla-ergonomica-flowback',
    description: 'Soporte lumbar adaptativo para jornadas largas.',
    longDescription:
      'La FlowBack utiliza un sistema de soporte lumbar dinámico que se adapta automáticamente a tu postura mientras te mueves. El asiento de espuma de alta densidad y el reposabrazos 4D permiten una configuración completamente personalizada. Certificada para 8+ horas de uso.',
    price: 1499000,
    originalPrice: 1799000,
    category: 'hogar',
    images: [img('office,chair', 52), img('ergonomic,chair', 53), img('desk,chair', 54)],
    rating: { average: 4.6, count: 234 },
    inventory: { status: 'low_stock', quantity: 4 },
    variants: [
      {
        type: 'color',
        label: 'Color',
        options: [
          { label: 'Negro', value: 'negro', available: true },
          { label: 'Gris', value: 'gris', available: true },
          { label: 'Azul Navy', value: 'navy', available: false },
        ],
      },
    ],
    badge: 'sale',
    tags: ['silla', 'ergonomica', 'oficina', 'home office'],
    relatedIds: ['p-001', 'p-016', 'p-019'],
    createdAt: '2024-01-25T00:00:00Z',
  },
  {
    id: 'p-019',
    name: 'Cafetera Prensa Francesa Nordic',
    slug: 'cafetera-prensa-francesa-nordic',
    description: 'Borosilicato doble pared, 1L, mantiene temperatura 2h.',
    longDescription:
      'La Prensa Francesa Nordic combina funcionalidad con diseño escandinavo. Su cuerpo de vidrio borosilicato de doble pared mantiene el café caliente hasta 2 horas sin necesidad de fuente de calor. El filtro de acero inoxidable de triple malla garantiza una infusión limpia y sin residuos.',
    price: 189000,
    category: 'hogar',
    images: [img('french,press', 55), img('coffee,maker', 56), img('coffee,brew', 57)],
    rating: { average: 4.5, count: 387 },
    inventory: { status: 'in_stock', quantity: 35 },
    variants: [
      {
        type: 'size',
        label: 'Capacidad',
        options: [
          { label: '350 ml', value: '350ml', available: true },
          { label: '1 litro', value: '1l', available: true },
        ],
      },
    ],
    badge: undefined,
    tags: ['cafe', 'prensa francesa', 'cocina', 'desayuno'],
    relatedIds: ['p-017', 'p-016', 'p-020'],
    createdAt: '2024-02-01T00:00:00Z',
  },
  {
    id: 'p-020',
    name: 'Organizador Modular Bamboo',
    slug: 'organizador-modular-bamboo',
    description: 'Sistema de almacenamiento en bambú sostenible.',
    longDescription:
      'El sistema modular Bamboo transforma cualquier espacio en un lugar ordenado y estético. Las piezas encajan entre sí sin herramientas, permitiendo infinitas configuraciones. El bambú FSC certificado es un material naturalmente antimicrobiano, resistente y de bajo impacto ambiental.',
    price: 149000,
    category: 'hogar',
    images: [img('bamboo,organizer', 58), img('desk,organizer', 59), img('bamboo,storage', 60)],
    rating: { average: 4.3, count: 142 },
    inventory: { status: 'in_stock', quantity: 50 },
    variants: [
      {
        type: 'size',
        label: 'Tamaño',
        options: [
          { label: 'Pequeño (3 piezas)', value: 'small', available: true },
          { label: 'Grande (6 piezas)', value: 'large', available: true },
        ],
      },
    ],
    badge: 'new',
    tags: ['organizador', 'bamboo', 'sostenible', 'hogar'],
    relatedIds: ['p-016', 'p-017', 'p-019'],
    createdAt: '2024-05-10T00:00:00Z',
  },
  {
    id: 'p-021',
    name: 'Planta Artificial Ficus 120cm',
    slug: 'planta-artificial-ficus-120cm',
    description: 'Aspecto ultra realista, cero mantenimiento.',
    longDescription:
      'El Ficus artificial de 120cm está fabricado con hojas de polietileno de alta densidad que imitan a la perfección las hojas naturales. A diferencia de las plantas reales, no necesita riego ni luz solar. El tronco de madera natural y la maceta de cerámica incluida completan el aspecto auténtico.',
    price: 259000,
    category: 'hogar',
    images: [img('indoor,plant', 61), img('tropical,plant', 62), img('green,plant', 63)],
    rating: { average: 4.2, count: 78 },
    inventory: { status: 'out_of_stock', quantity: 0 },
    variants: [],
    badge: undefined,
    tags: ['decoracion', 'planta artificial', 'hogar'],
    relatedIds: ['p-016', 'p-019', 'p-020'],
    createdAt: '2024-03-20T00:00:00Z',
  },

  // ── DEPORTES ──────────────────────────────────────────────────────────
  {
    id: 'p-022',
    name: 'Esterilla Yoga Premium 6mm',
    slug: 'esterilla-yoga-premium-6mm',
    description: 'TPE ecológico antideslizante, 183x61cm.',
    longDescription:
      'La esterilla de yoga Premium está fabricada en TPE (Thermoplastic Elastomer) libre de PVC, látex y metales pesados. Su textura antideslizante funciona tanto en superficies de madera como en alfombra. El grosor de 6mm ofrece amortiguación óptima para posturas de suelo sin sacrificar estabilidad.',
    price: 129000,
    originalPrice: 159000,
    category: 'deportes',
    images: [img('yoga,mat', 64), img('exercise,mat', 65), img('fitness,yoga', 66)],
    rating: { average: 4.7, count: 445 },
    inventory: { status: 'in_stock', quantity: 80 },
    variants: [
      {
        type: 'color',
        label: 'Color',
        options: [
          { label: 'Morado', value: 'morado', available: true },
          { label: 'Azul', value: 'azul', available: true },
          { label: 'Verde Jade', value: 'verde-jade', available: true },
          { label: 'Negro', value: 'negro', available: true },
        ],
      },
    ],
    badge: 'sale',
    tags: ['yoga', 'fitness', 'esterilla', 'ecologico'],
    relatedIds: ['p-023', 'p-024', 'p-025'],
    createdAt: '2024-01-10T00:00:00Z',
  },
  {
    id: 'p-023',
    name: 'Mancuernas Ajustables 5-25kg',
    slug: 'mancuernas-ajustables-5-25kg',
    description: 'Sistema de ajuste rápido en 15 niveles de peso.',
    longDescription:
      'Las mancuernas ajustables reemplazan un set completo de 15 pares con un sistema de ajuste de peso rápido por dial. El rango de 5 a 25kg en incrementos de 2.5kg se ajusta en menos de 5 segundos. El revestimiento de uretano protege el suelo y reduce el ruido en ejercicio en casa.',
    price: 899000,
    category: 'deportes',
    images: [img('dumbbells,weights', 67), img('gym,equipment', 68), img('fitness,weights', 69)],
    rating: { average: 4.8, count: 192 },
    inventory: { status: 'low_stock', quantity: 7 },
    variants: [],
    badge: 'hot',
    tags: ['mancuernas', 'pesas', 'gym en casa', 'fitness'],
    relatedIds: ['p-022', 'p-024', 'p-025'],
    createdAt: '2024-02-18T00:00:00Z',
  },
  {
    id: 'p-024',
    name: 'Cuerda de Saltar Pro Speed',
    slug: 'cuerda-saltar-pro-speed',
    description: 'Cable de acero con rodamientos de precisión para doble salto.',
    longDescription:
      'La Pro Speed está diseñada para atletas que practican CrossFit y doble salto. El cable de acero recubierto de PVC de 3mm y los rodamientos de bolas de precisión garantizan una rotación suave y rápida. Los mangos ergonómicos de aluminio CNC absorben vibraciones y ofrecen grip seguro.',
    price: 89000,
    category: 'deportes',
    images: [img('jump,rope', 70), img('crossfit,training', 71), img('skipping,rope', 72)],
    rating: { average: 4.5, count: 263 },
    inventory: { status: 'in_stock', quantity: 120 },
    variants: [
      {
        type: 'color',
        label: 'Color',
        options: [
          { label: 'Negro', value: 'negro', available: true },
          { label: 'Rojo', value: 'rojo', available: true },
        ],
      },
    ],
    badge: undefined,
    tags: ['cuerda', 'crossfit', 'cardio', 'salto'],
    relatedIds: ['p-022', 'p-023', 'p-025'],
    createdAt: '2024-03-25T00:00:00Z',
  },
  {
    id: 'p-025',
    name: 'Botella Térmica HydroFlow 1L',
    slug: 'botella-termica-hydroflow-1l',
    description: 'Acero inox 18/8, mantiene frío 24h, caliente 12h.',
    longDescription:
      'La HydroFlow 1L utiliza tecnología de vacío de doble pared en acero inoxidable 18/8 grado alimentario. Sin BPA ni sabores metálicos. La tapa de cierre hermético de rosca evita derrames y la boca ancha facilita agregar hielo y limpiar el interior.',
    price: 119000,
    originalPrice: 149000,
    category: 'deportes',
    images: [img('water,bottle', 73), img('sport,bottle', 74), img('hydration,flask', 75)],
    rating: { average: 4.6, count: 892 },
    inventory: { status: 'in_stock', quantity: 150 },
    variants: [
      {
        type: 'color',
        label: 'Color',
        options: [
          { label: 'Negro Mate', value: 'negro', available: true },
          { label: 'Azul Océano', value: 'azul', available: true },
          { label: 'Blanco Ártico', value: 'blanco', available: true },
          { label: 'Coral', value: 'coral', available: false },
        ],
      },
    ],
    badge: 'sale',
    tags: ['botella', 'termica', 'hidratacion', 'deporte'],
    relatedIds: ['p-022', 'p-023', 'p-013'],
    createdAt: '2024-01-05T00:00:00Z',
  },
  {
    id: 'p-026',
    name: 'Banda Resistencia Set x5',
    slug: 'banda-resistencia-set-x5',
    description: 'Látex natural 100%, resistencias de 10 a 50kg.',
    longDescription:
      'El set incluye 5 bandas de látex natural de diferente grosor (resistencias de 10, 20, 30, 40 y 50kg) para un entrenamiento funcional completo. Cada banda tiene 200cm de largo y viene con instrucciones de 30 ejercicios. Porta-bandas incluido.',
    price: 79000,
    category: 'deportes',
    images: [img('resistance,bands', 76), img('fitness,bands', 77), img('exercise,resistance', 78)],
    rating: { average: 4.4, count: 334 },
    inventory: { status: 'in_stock', quantity: 200 },
    variants: [],
    badge: 'new',
    tags: ['bandas', 'resistencia', 'funcional', 'gym en casa'],
    relatedIds: ['p-022', 'p-023', 'p-024'],
    createdAt: '2024-04-28T00:00:00Z',
  },

  // ── LIBROS ────────────────────────────────────────────────────────────
  {
    id: 'p-027',
    name: 'Atomic Habits — James Clear',
    slug: 'atomic-habits-james-clear',
    description: 'El sistema comprobado para mejorar un 1% cada día.',
    longDescription:
      'Con más de 15 millones de copias vendidas, Atomic Habits es el libro de productividad más leído de la última década. Clear explica con ciencia y ejemplos prácticos cómo los pequeños hábitos compuestos generan resultados extraordinarios. Incluye el sistema de los "4 levers" para construir buenos hábitos y romper los malos.',
    price: 59000,
    category: 'libros',
    images: [img('book,reading', 79), img('lifestyle,book', 80), img('bestseller,book', 81)],
    rating: { average: 4.9, count: 1243 },
    inventory: { status: 'in_stock', quantity: 80 },
    variants: [
      {
        type: 'size',
        label: 'Formato',
        options: [
          { label: 'Tapa blanda', value: 'paperback', available: true },
          { label: 'Tapa dura', value: 'hardcover', available: true },
        ],
      },
    ],
    badge: 'hot',
    tags: ['productividad', 'habitos', 'autoayuda', 'bestseller'],
    relatedIds: ['p-028', 'p-029', 'p-030'],
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'p-028',
    name: 'Clean Code — Robert C. Martin',
    slug: 'clean-code-robert-martin',
    description: 'El manual definitivo para escribir código mantenible.',
    longDescription:
      'Uncle Bob comparte décadas de experiencia en este libro que se ha convertido en lectura obligada para desarrolladores de software. Aprende principios, patrones y prácticas para escribir código limpio, desde nombres significativos hasta refactoring sistemático. Incluye casos de estudio con refactoring completo.',
    price: 89000,
    category: 'libros',
    images: [img('programming,book', 82), img('coding,technology', 83), img('software,engineering', 84)],
    rating: { average: 4.7, count: 678 },
    inventory: { status: 'in_stock', quantity: 45 },
    variants: [
      {
        type: 'size',
        label: 'Formato',
        options: [
          { label: 'Tapa blanda', value: 'paperback', available: true },
          { label: 'Digital PDF', value: 'pdf', available: true },
        ],
      },
    ],
    badge: undefined,
    tags: ['programacion', 'desarrollo', 'codigo limpio', 'ingenieria'],
    relatedIds: ['p-027', 'p-029', 'p-031'],
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'p-029',
    name: 'Sapiens — Yuval Noah Harari',
    slug: 'sapiens-yuval-noah-harari',
    description: 'Una breve historia de la humanidad que lo cambia todo.',
    longDescription:
      'Harari ofrece una perspectiva radicalmente nueva sobre la historia humana, desde los primeros Homo Sapiens hasta la era moderna. Con narrativa brillante, explora cómo el lenguaje, la religión, el dinero y el Estado moldearon nuestra especie. Un libro que transforma la manera de ver el mundo.',
    price: 65000,
    originalPrice: 79000,
    category: 'libros',
    images: [img('history,book', 85), img('world,history', 86), img('anthropology,book', 87)],
    rating: { average: 4.8, count: 2100 },
    inventory: { status: 'in_stock', quantity: 95 },
    variants: [
      {
        type: 'size',
        label: 'Formato',
        options: [
          { label: 'Tapa blanda', value: 'paperback', available: true },
          { label: 'Tapa dura', value: 'hardcover', available: false },
        ],
      },
    ],
    badge: 'sale',
    tags: ['historia', 'humanidad', 'ciencia', 'bestseller'],
    relatedIds: ['p-027', 'p-028', 'p-030'],
    createdAt: '2024-02-01T00:00:00Z',
  },
  {
    id: 'p-030',
    name: 'Diseño de la Experiencia de Usuario',
    slug: 'diseno-experiencia-usuario',
    description: 'Fundamentos y práctica de UX/UI para diseñadores modernos.',
    longDescription:
      'Guía completa que cubre desde investigación de usuarios hasta sistemas de diseño escalables. Incluye metodologías de Design Thinking, wireframing, prototipado y pruebas de usabilidad. Con más de 200 casos de estudio de productos reales de empresas como Airbnb, Spotify y Google.',
    price: 79000,
    category: 'libros',
    images: [img('design,book', 88), img('ux,design', 89), img('user,interface,book', 90)],
    rating: { average: 4.5, count: 234 },
    inventory: { status: 'low_stock', quantity: 8 },
    variants: [
      {
        type: 'size',
        label: 'Formato',
        options: [
          { label: 'Tapa blanda', value: 'paperback', available: true },
          { label: 'Digital PDF', value: 'pdf', available: true },
        ],
      },
    ],
    badge: 'new',
    tags: ['ux', 'ui', 'diseño', 'producto'],
    relatedIds: ['p-027', 'p-028', 'p-031'],
    createdAt: '2024-05-05T00:00:00Z',
  },
  {
    id: 'p-031',
    name: 'The Pragmatic Programmer',
    slug: 'the-pragmatic-programmer',
    description: '20 años de consejos atemporales para desarrolladores.',
    longDescription:
      'Actualizado en su 20 aniversario, The Pragmatic Programmer sigue siendo la guía más influyente para convertirse en un mejor desarrollador de software. Hunt y Thomas comparten lecciones sobre carrera, código, comunicación y mantenibilidad que trascienden lenguajes y frameworks.',
    price: 95000,
    category: 'libros',
    images: [img('technology,book', 91), img('developer,programming', 92), img('software,developer', 93)],
    rating: { average: 4.8, count: 445 },
    inventory: { status: 'in_stock', quantity: 32 },
    variants: [
      {
        type: 'size',
        label: 'Formato',
        options: [
          { label: 'Tapa blanda', value: 'paperback', available: true },
          { label: 'Tapa dura', value: 'hardcover', available: true },
        ],
      },
    ],
    badge: undefined,
    tags: ['programacion', 'desarrollo', 'carrera', 'ingenieria'],
    relatedIds: ['p-028', 'p-029', 'p-030'],
    createdAt: '2024-03-01T00:00:00Z',
  },

  // ── ACCESORIOS ────────────────────────────────────────────────────────
  {
    id: 'p-032',
    name: 'Mochila Daypack 20L Impermeable',
    slug: 'mochila-daypack-20l-impermeable',
    description: 'Nylon 420D con puerto USB externo y compartimento laptop.',
    longDescription:
      'La Daypack 20L está pensada para el commuter urbano moderno. Su material nylon 420D con recubrimiento PU ofrece resistencia al agua sin recargar peso. El compartimento acolchado para laptop soporta hasta 15.6", el puerto USB externo se conecta al power bank interno y la espalda ergonómica con canales de ventilación mejora la comodidad.',
    price: 199000,
    originalPrice: 249000,
    category: 'accesorios',
    images: [img('backpack,laptop', 94), img('travel,backpack', 95), img('urban,backpack', 96)],
    rating: { average: 4.6, count: 378 },
    inventory: { status: 'in_stock', quantity: 55 },
    variants: [
      {
        type: 'color',
        label: 'Color',
        options: [
          { label: 'Negro', value: 'negro', available: true },
          { label: 'Gris Carbón', value: 'gris', available: true },
          { label: 'Navy', value: 'navy', available: true },
        ],
      },
    ],
    badge: 'sale',
    tags: ['mochila', 'laptop', 'viaje', 'urbano'],
    relatedIds: ['p-033', 'p-034', 'p-001'],
    createdAt: '2024-01-20T00:00:00Z',
  },
  {
    id: 'p-033',
    name: 'Cartera Slim Bifold RFID',
    slug: 'cartera-slim-bifold-rfid',
    description: 'Cuero vacuno full-grain, bloqueo RFID, 6 tarjetas.',
    longDescription:
      'La cartera Slim Bifold está confeccionada en cuero vacuno full-grain de curtición vegetal que mejora con el uso. Su estructura minimalista cabe hasta 6 tarjetas y billetes sin crear bulto en el bolsillo trasero. El revestimiento de aluminio RFID protege tus tarjetas de lectura no autorizada.',
    price: 139000,
    category: 'accesorios',
    images: [img('leather,wallet', 97), img('slim,wallet', 98), img('card,wallet', 99)],
    rating: { average: 4.5, count: 219 },
    inventory: { status: 'in_stock', quantity: 40 },
    variants: [
      {
        type: 'color',
        label: 'Color',
        options: [
          { label: 'Marrón Cognac', value: 'cognac', available: true },
          { label: 'Negro', value: 'negro', available: true },
          { label: 'Tan', value: 'tan', available: false },
        ],
      },
    ],
    badge: 'new',
    tags: ['cartera', 'cuero', 'rfid', 'minimalista'],
    relatedIds: ['p-032', 'p-034', 'p-035'],
    createdAt: '2024-05-15T00:00:00Z',
  },
  {
    id: 'p-034',
    name: 'Gafas de Sol Polarizadas Aviator',
    slug: 'gafas-sol-polarizadas-aviator',
    description: 'Marco de titanio, lentes polarizadas UV400.',
    longDescription:
      'Las Aviator combinan el diseño clásico de las gafas de aviador con materiales de alta tecnología. El marco ultraligero de titanio pesa solo 18g, mientras que las lentes polarizadas de policarbonato filtran el 100% de los rayos UV-A y UV-B. Incluye estuche rígido de aluminio y paño de microfibra.',
    price: 249000,
    originalPrice: 299000,
    category: 'accesorios',
    images: [img('aviator,sunglasses', 100), img('polarized,sunglasses', 101), img('fashion,sunglasses', 102)],
    rating: { average: 4.4, count: 167 },
    inventory: { status: 'in_stock', quantity: 28 },
    variants: [
      {
        type: 'color',
        label: 'Lente',
        options: [
          { label: 'Gris ahumado', value: 'gris', available: true },
          { label: 'Marrón degradado', value: 'marron', available: true },
          { label: 'Espejo azul', value: 'espejo-azul', available: true },
        ],
      },
    ],
    badge: 'sale',
    tags: ['gafas', 'sol', 'polarizadas', 'titanio'],
    relatedIds: ['p-032', 'p-033', 'p-035'],
    createdAt: '2024-03-10T00:00:00Z',
  },
  {
    id: 'p-035',
    name: 'Pulsera Beaded Minimal',
    slug: 'pulsera-beaded-minimal',
    description: 'Piedras naturales de lava y ónix, elástico premium.',
    longDescription:
      'Cada pulsera está hecha a mano con piedras naturales de lava volcánica y ónix negro pulido enfiladas en cordón elástico de alta resistencia. Las piedras de lava son porosas y pueden usarse con aceites esenciales como difusor personal. Talla ajustable de 16 a 20cm.',
    price: 69000,
    category: 'accesorios',
    images: [img('bracelet,jewelry', 103), img('beaded,bracelet', 104), img('stone,jewelry', 105)],
    rating: { average: 4.3, count: 98 },
    inventory: { status: 'out_of_stock', quantity: 0 },
    variants: [],
    badge: undefined,
    tags: ['pulsera', 'piedras naturales', 'joyeria', 'handmade'],
    relatedIds: ['p-033', 'p-034', 'p-032'],
    createdAt: '2024-02-25T00:00:00Z',
  },
  {
    id: 'p-036',
    name: 'Perfume Woody Amber 100ml',
    slug: 'perfume-woody-amber',
    description: 'Eau de parfum amaderado con notas de ámbar y sándalo.',
    longDescription:
      'Una fragancia sofisticada que evoca bosques húmedos al amanecer. La nota de salida de bergamota y pimienta rosa da paso al corazón de madera de cedro y vetiver, que se asienta en una base profunda de ámbar gris y sándalo cremoso. Concentración Eau de Parfum: 12-15 horas de duración.',
    price: 299000,
    originalPrice: 360000,
    category: 'accesorios',
    images: [img('perfume,bottle', 106), img('fragrance,cologne', 107), img('luxury,perfume', 108)],
    rating: { average: 4.7, count: 203 },
    inventory: { status: 'in_stock', quantity: 18 },
    variants: [
      {
        type: 'size',
        label: 'Tamaño',
        options: [
          { label: '50 ml', value: '50ml', available: true },
          { label: '100 ml', value: '100ml', available: true },
        ],
      },
    ],
    badge: 'sale',
    tags: ['perfume', 'fragancia', 'woody', 'ambar'],
    relatedIds: ['p-033', 'p-034', 'p-035'],
    createdAt: '2024-04-05T00:00:00Z',
  },
]
