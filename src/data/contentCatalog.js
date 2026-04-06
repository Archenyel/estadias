export const contentCategories = [
  'Ventas',
  'Finanzas',
  'Legal',
  'Marketing',
  'Innovacion',
  'Operaciones',
  'Exportacion',
]

export const contentStageTags = [
  { value: 'idea', label: 'Idea' },
  { value: 'validacion', label: 'Validacion' },
  { value: 'modeloNegocio', label: 'Modelo de negocio' },
  { value: 'formalizacion', label: 'Formalizacion' },
  { value: 'comercializacion', label: 'Comercializacion' },
  { value: 'operacion', label: 'Operacion' },
  { value: 'escalamiento', label: 'Escalamiento' },
  { value: 'internacionalizacion', label: 'Internacionalizacion' },
]

export const contentCatalog = [
  {
    id: 'curso-ventas-iniciales',
    tipo: 'curso',
    titulo: 'Curso: Ventas iniciales para emprendedores',
    descripcion: 'Estructura tu primer proceso comercial y cierra tus primeras ventas.',
    tema: 'Ventas',
    etapas: ['validacion', 'comercializacion'],
    duracion: '2h 30m',
    formatoPrincipal: 'video',
    materiales: [
      { id: 'ventas-guion', nombre: 'Guion de ventas inicial.pdf', url: '#' },
      { id: 'ventas-checklist', nombre: 'Checklist de seguimiento.xlsx', url: '#' },
    ],
    lecciones: [
      {
        id: 'v1',
        titulo: 'Fundamentos de venta consultiva',
        tipo: 'video',
        duracion: '25m',
        descripcion: 'Comprende el proceso de venta consultiva para emprendimientos.',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      },
      {
        id: 'v2',
        titulo: 'Estructura de primer contacto comercial',
        tipo: 'texto',
        duracion: '15m',
        descripcion: 'Guia practica para estructurar mensajes de acercamiento comercial.',
        contenidoTexto: 'Define tu propuesta en 3 ideas: problema, solucion y resultado esperado.',
      },
      {
        id: 'v3',
        titulo: 'Checklist de cierre de venta',
        tipo: 'checklist',
        duracion: '10m',
        descripcion: 'Lista de verificacion para cerrar acuerdos iniciales.',
        checklist: ['Confirmar necesidad', 'Validar decisionador', 'Definir proximo paso'],
      },
    ],
  },
  {
    id: 'plantilla-propuesta-valor',
    tipo: 'plantilla',
    titulo: 'Plantilla de propuesta de valor',
    descripcion: 'Documento editable para clarificar problema, cliente y promesa de valor.',
    tema: 'Innovacion',
    etapas: ['idea', 'validacion'],
    duracion: '30m',
    formatoPrincipal: 'pdf',
    materiales: [{ id: 'pv-template', nombre: 'Plantilla propuesta valor.pdf', url: '#' }],
    lecciones: [
      {
        id: 'pv1',
        titulo: 'Uso guiado de la plantilla',
        tipo: 'pdf',
        duracion: '30m',
        descripcion: 'Instrucciones para completar la plantilla paso a paso.',
        pdfUrl: '#',
      },
    ],
  },
  {
    id: 'guia-formalizacion',
    tipo: 'guia',
    titulo: 'Guia practica de formalizacion',
    descripcion: 'Pasos esenciales para formalizar tu emprendimiento segun contexto local.',
    tema: 'Legal',
    etapas: ['formalizacion'],
    duracion: '1h',
    formatoPrincipal: 'pdf',
    materiales: [{ id: 'legal-checklist', nombre: 'Checklist formalizacion.pdf', url: '#' }],
    lecciones: [
      {
        id: 'g1',
        titulo: 'Ruta legal inicial',
        tipo: 'pdf',
        duracion: '20m',
        descripcion: 'Resumen de pasos legales y administrativos recomendados.',
        pdfUrl: '#',
      },
      {
        id: 'g2',
        titulo: 'Checklist de documentos',
        tipo: 'checklist',
        duracion: '15m',
        descripcion: 'Documentos minimos para iniciar formalizacion.',
        checklist: ['Documento de identidad', 'Registro tributario', 'Datos de domicilio fiscal'],
      },
    ],
  },
  {
    id: 'descargable-flujo-caja',
    tipo: 'descargable',
    titulo: 'Plantilla descargable de flujo de caja',
    descripcion: 'Formato para proyectar ingresos y egresos mensuales.',
    tema: 'Finanzas',
    etapas: ['operacion', 'escalamiento'],
    duracion: '20m',
    formatoPrincipal: 'plantilla',
    materiales: [{ id: 'cashflow', nombre: 'Flujo de caja mensual.xlsx', url: '#' }],
    lecciones: [
      {
        id: 'f1',
        titulo: 'Como usar la plantilla de flujo de caja',
        tipo: 'texto',
        duracion: '20m',
        descripcion: 'Instrucciones para proyectar ingresos, egresos y saldo mensual.',
        contenidoTexto: 'Registra ingresos por linea de negocio y egresos fijos/variables para cada mes.',
      },
    ],
  },
  {
    id: 'curso-marketing-digital',
    tipo: 'curso',
    titulo: 'Curso: Marketing digital para crecimiento',
    descripcion: 'Aprende a generar demanda con contenido, pauta y optimizacion.',
    tema: 'Marketing',
    etapas: ['comercializacion', 'escalamiento'],
    duracion: '3h',
    formatoPrincipal: 'video',
    materiales: [{ id: 'mk-plan', nombre: 'Plantilla plan de marketing.docx', url: '#' }],
    lecciones: [
      {
        id: 'm1',
        titulo: 'Canales de captacion digital',
        tipo: 'video',
        duracion: '35m',
        descripcion: 'Seleccion de canales segun etapa y presupuesto.',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      },
      {
        id: 'm2',
        titulo: 'Embudo de conversion basico',
        tipo: 'texto',
        duracion: '20m',
        descripcion: 'Diseno de embudo simple para convertir trafico en clientes.',
        contenidoTexto: 'Define objetivo por etapa: atraccion, consideracion y conversion.',
      },
    ],
  },
  {
    id: 'guia-exportacion',
    tipo: 'guia',
    titulo: 'Guia para iniciar exportacion',
    descripcion: 'Checklist de preparacion comercial y operativa para nuevos mercados.',
    tema: 'Exportacion',
    etapas: ['internacionalizacion'],
    duracion: '1h 15m',
    formatoPrincipal: 'pdf',
    materiales: [{ id: 'exp-check', nombre: 'Checklist readiness internacional.pdf', url: '#' }],
    lecciones: [
      {
        id: 'e1',
        titulo: 'Evaluacion de mercados destino',
        tipo: 'pdf',
        duracion: '25m',
        descripcion: 'Marco base para evaluar mercados potenciales.',
        pdfUrl: '#',
      },
      {
        id: 'e2',
        titulo: 'Plan inicial de entrada',
        tipo: 'checklist',
        duracion: '20m',
        descripcion: 'Secuencia de pasos para definir tu estrategia de entrada.',
        checklist: ['Mercado objetivo priorizado', 'Canal definido', 'Requisitos regulatorios revisados'],
      },
    ],
  },
]

export const getContentById = (contentId) => {
  return contentCatalog.find((item) => item.id === contentId) || null
}

export const getStageLabelByValue = (stageValue) => {
  const stage = contentStageTags.find((item) => item.value === stageValue)
  return stage ? stage.label : stageValue
}
