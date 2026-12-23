'use strict';

/**
 * Datos estructurados de Casa 43
 * Categorías del menú, platillos, espacios y horarios de reservación.
 */
window.CASA43_DATA = {
  categories: [
    { id: 'entradas', label: 'Entradas' },
    { id: 'brasa', label: 'Brasa & Mar' },
    { id: 'fuertes', label: 'Platos Fuertes' },
    { id: 'cocteleria', label: 'Coctelería' },
    { id: 'postres', label: 'Postres' }
  ],

  dishes: [
    {
      id: 'ent-1',
      category: 'entradas',
      name: 'Crudo de Pesca Blanca y Cítricos',
      price: 15.50,
      description: 'Láminas de pesca fresca del día en aguachile de limón mandarino, aceite de cilantro, rábano sandía y tostadas de maíz criollo.',
      tags: ['firma', 'sin-gluten'],
      tagLabels: ['Firma de la casa', 'Sin gluten']
    },
    {
      id: 'ent-2',
      category: 'entradas',
      name: 'Coliflor Rostizada al Carbón',
      price: 12.00,
      description: 'Glaseado de ají amarillo y miel de agave, crema de almendra tostada, alcaparras crujientes y hierbas de jardín.',
      tags: ['vegetariano', 'sin-gluten'],
      tagLabels: ['Vegetariano', 'Sin gluten']
    },
    {
      id: 'ent-3',
      category: 'entradas',
      name: 'Tuétano a la Brasa con Tartar',
      price: 17.00,
      description: 'Hueso horneado sobre encino, tartar de res cortado a cuchillo, emulsión de mostaza antigua y pan de masa madre.',
      tags: ['firma'],
      tagLabels: ['Firma de la casa']
    },
    {
      id: 'ent-4',
      category: 'entradas',
      name: 'Burrata Artesanal y Tomate Heirloom',
      price: 14.50,
      description: 'Tomates de temporada macerados en vinagre de jerez, pesto de albahaca morada, pistachos tostados y aceite de oliva virgen.',
      tags: ['vegetariano', 'sin-gluten'],
      tagLabels: ['Vegetariano', 'Sin gluten']
    },
    {
      id: 'bra-1',
      category: 'brasa',
      name: 'Picaña de Res a la Brasa (320 g)',
      price: 29.00,
      description: 'Sellado sobre brasa de encino, mantequilla de ajo negro, chimichurri de hierbas frescas y papas confitadas al romero.',
      tags: ['firma', 'sin-gluten'],
      tagLabels: ['Firma de la casa', 'Sin gluten']
    },
    {
      id: 'bra-2',
      category: 'brasa',
      name: 'Pulpo Zarandeado en Adobo Suave',
      price: 26.50,
      description: 'Tentáculo a la parrilla con adobo de chiles secos dulces, puré de papa ahumada y ensalada tibia de hinojo.',
      tags: ['sin-gluten'],
      tagLabels: ['Sin gluten']
    },
    {
      id: 'bra-3',
      category: 'brasa',
      name: 'Salmón Glaseado en Miso Blanco',
      price: 24.50,
      description: 'Cocción en plancha de hierro, bok choy salteado al sésamo, arroz jazmín y reducción cítrica de jengibre.',
      tags: [],
      tagLabels: ['Cocina de mar']
    },
    {
      id: 'bra-4',
      category: 'brasa',
      name: 'Costilla Corta Braseada 14 Horas',
      price: 31.00,
      description: 'Glaseado en su propio jugo con cacao amargo, polenta cremosa de queso añejo y chalotas caramelizadas.',
      tags: ['firma', 'sin-gluten'],
      tagLabels: ['Firma de la casa', 'Sin gluten']
    },
    {
      id: 'fue-1',
      category: 'fuertes',
      name: 'Risotto de Hongos Silvestres y Trufa',
      price: 22.00,
      description: 'Arroz carnaroli cocido lentamente en caldo vegetal tostado, mezcla de setas de bosque, parmesano reggiano y aceite de trufa.',
      tags: ['vegetariano', 'sin-gluten'],
      tagLabels: ['Vegetariano', 'Sin gluten']
    },
    {
      id: 'fue-2',
      category: 'fuertes',
      name: 'Pollo Orgánico en Mole de Almendra',
      price: 21.50,
      description: 'Suprema rostizada con piel crujiente, mole sedoso de almendra tostada, ajonjolí y vegetales tiernos de estación.',
      tags: ['firma', 'sin-gluten'],
      tagLabels: ['Firma de la casa', 'Sin gluten']
    },
    {
      id: 'fue-3',
      category: 'fuertes',
      name: 'Tagliatelle Fresco con Ragú de Cordero',
      price: 23.00,
      description: 'Pasta elaborada en casa, ragú cocido a fuego bajo con vino tinto, romero fresco y lascas de pecorino curado.',
      tags: [],
      tagLabels: ['Pasta artesanal']
    },
    {
      id: 'fue-4',
      category: 'fuertes',
      name: 'Berenjena Lacada con Tahini y Granada',
      price: 18.00,
      description: 'Asada entera al horno de piedra, salsa cremosa de ajonjolí, garbanzos especiados y menta fresca.',
      tags: ['vegetariano', 'sin-gluten'],
      tagLabels: ['Vegetariano', 'Sin gluten']
    },
    {
      id: 'coc-1',
      category: 'cocteleria',
      name: 'Ciprés 43 (Firma)',
      price: 13.00,
      description: 'Ginebra botánica infusionada con romero, cordial de toronja rosada, licor herbal y tónica artesanal.',
      tags: ['firma', 'sin-gluten'],
      tagLabels: ['Firma de la casa', 'Sin gluten']
    },
    {
      id: 'coc-2',
      category: 'cocteleria',
      name: 'Negroni Ahumado en Encino',
      price: 14.00,
      description: 'Mezcal espadín joven, vermut rojo reserva, bitter italiano y piel de naranja flameada.',
      tags: ['sin-gluten'],
      tagLabels: ['Sin gluten']
    },
    {
      id: 'coc-3',
      category: 'cocteleria',
      name: 'Sour de Maracuyá y Cardamomo',
      price: 12.50,
      description: 'Whisky bourbon, pulpa fresca de maracuyá, jarabe especiado de cardamomo y espuma sedosa.',
      tags: ['sin-gluten'],
      tagLabels: ['Sin gluten']
    },
    {
      id: 'coc-4',
      category: 'cocteleria',
      name: 'Botánico Sin Alcohol',
      price: 8.50,
      description: 'Destilado botánico cero grados, pepino fresco, albahaca, limón verde y agua mineral gasificada.',
      tags: ['vegetariano', 'sin-gluten'],
      tagLabels: ['Sin alcohol', 'Sin gluten']
    },
    {
      id: 'pos-1',
      category: 'postres',
      name: 'Tarta Vasca de Queso Añejo',
      price: 10.50,
      description: 'Centro cremoso de queso de cabra y crema, superficie caramelizada al horno y compota tibia de frutos rojos.',
      tags: ['firma', 'vegetariano'],
      tagLabels: ['Firma de la casa', 'Vegetariano']
    },
    {
      id: 'pos-2',
      category: 'postres',
      name: 'Texturas de Chocolate 70% y Sal de Mar',
      price: 11.00,
      description: 'Ganache oscuro, crumble de cacao, helado artesanal de vainilla de papantla y aceite de oliva.',
      tags: ['vegetariano'],
      tagLabels: ['Vegetariano']
    }
  ],

  spaces: [
    {
      id: 'salon',
      name: 'Salón Principal',
      capacity: 'Capacidad: 40 comensales',
      atmosphere: 'Iluminación tenue, mesas de madera maciza y vista directa a la cocina abierta.',
      idealFor: 'Cenas en pareja, veladas tranquilas y servicio completo a la carta.',
      schedule: 'Disponible en todos los turnos',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=85',
      alt: 'Salón Principal de Casa 43 con mesas de madera y luz cálida'
    },
    {
      id: 'terraza',
      name: 'Terraza Jardín',
      capacity: 'Capacidad: 28 comensales',
      atmosphere: 'Patio abierto rodeado de vegetación viva, cubierta retráctil y calefacción exterior nocturna.',
      idealFor: 'Almuerzos de fin de semana, coctelería al atardecer y grupos de amigos.',
      schedule: 'Almuerzo y cena',
      image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=85',
      alt: 'Terraza Jardín de Casa 43 rodeada de plantas'
    },
    {
      id: 'barra',
      name: 'Barra de Coctelería',
      capacity: 'Capacidad: 12 lugares',
      atmosphere: 'Barra de piedra natural frente al equipo de mixología, ideal para degustar cócteles y entradas.',
      idealFor: 'Visitas espontáneas, aperitivos y maridajes con destilados.',
      schedule: 'Orden de llegada o reserva',
      image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=85',
      alt: 'Barra de Coctelería de Casa 43 con iluminación ambiental'
    },
    {
      id: 'privado',
      name: 'Mesa Privada',
      capacity: 'Capacidad: hasta 18 comensales',
      atmosphere: 'Salón reservado con privacidad acústica, mesa imperial y atención dedicada de sommelier.',
      idealFor: 'Cenas ejecutivas, celebraciones íntimas y menús degustación.',
      schedule: 'Bajo reservación previa',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85',
      alt: 'Mesa Privada preparada para cena de grupo en Casa 43'
    }
  ],

  timeSlots: [
    '12:30',
    '13:30',
    '14:30',
    '18:30',
    '19:30',
    '20:30',
    '21:30',
    '22:00'
  ]
};
