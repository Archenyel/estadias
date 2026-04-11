export const serviceCategories = [
  'Modelo de negocio',
  'Mentoria',
  'Formalizacion',
  'Estrategia comercial',
  'Internacionalizacion',
  'Innovacion',
  'Cumplimiento',
]

export const serviceStageTags = [
  { value: 'idea', label: 'Idea' },
  { value: 'validacion', label: 'Validacion' },
  { value: 'modeloNegocio', label: 'Modelo de negocio' },
  { value: 'formalizacion', label: 'Formalizacion' },
  { value: 'comercializacion', label: 'Comercializacion' },
  { value: 'operacion', label: 'Operacion' },
  { value: 'escalamiento', label: 'Escalamiento' },
  { value: 'internacionalizacion', label: 'Internacionalizacion' },
]

export const serviceCountryOptions = ['Mexico', 'Colombia', 'Chile', 'Peru', 'Regional']

export const serviceModeOptions = ['Virtual', 'Presencial', 'Hibrido']

export const serviceCatalog = [
  {
    id: 'svc-modelo-negocio',
    nombre: 'Consultoria en modelo de negocio',
    descripcion: 'Diagnostico y rediseño del modelo para mejorar sostenibilidad y rentabilidad.',
    categoria: 'Modelo de negocio',
    etapas: ['idea', 'validacion', 'modeloNegocio'],
    paises: ['Regional'],
    modalidad: 'Hibrido',
    precio: 'Cotizacion',
    tipoServicio: 'Consultoria',
    paraQuien: 'Emprendimientos en fase temprana y MiPyMEs en ajuste de oferta.',
    problemasQueResuelve: [
      'Modelo de ingresos poco claro',
      'Dificultad para definir cliente objetivo',
      'Baja conversion inicial',
    ],
    duracion: '4 semanas',
    condiciones: [
      'Sesion inicial de diagnostico obligatoria.',
      'Disponibilidad de 2 horas semanales del equipo emprendedor.'
    ],
    categoriasRelacionadas: ['Modelo de negocio', 'Estrategia comercial'],
    entregables: ['Mapa de modelo de negocio', 'Plan de validacion', 'Ruta de mejora'],
    consultorAsignable: 'Especialista en estrategia de negocio',
  },
  {
    id: 'svc-mentoria-crecimiento',
    nombre: 'Mentoria de crecimiento',
    descripcion: 'Acompañamiento para priorizar acciones comerciales y operativas de crecimiento.',
    categoria: 'Mentoria',
    etapas: ['comercializacion', 'operacion', 'escalamiento'],
    paises: ['Regional'],
    modalidad: 'Virtual',
    precio: '$250 USD / mes',
    tipoServicio: 'Mentoria',
    paraQuien: 'Emprendimientos con primeras ventas y empresas en expansion.',
    problemasQueResuelve: ['Falta de foco estrategico', 'Bajo seguimiento de indicadores'],
    duracion: '8 sesiones (2 meses)',
    condiciones: [
      'Compromiso de asistencia a sesiones quincenales.',
      'Compartir metricas comerciales basicas para seguimiento.'
    ],
    categoriasRelacionadas: ['Mentoria', 'Estrategia comercial'],
    entregables: ['Plan de crecimiento', 'Tablero de indicadores', 'Sesion de seguimiento'],
    consultorAsignable: 'Mentor senior de crecimiento',
  },
  {
    id: 'svc-formalizacion',
    nombre: 'Ruta de formalizacion empresarial',
    descripcion: 'Asesoria para estructura legal, fiscal y administrativa del negocio.',
    categoria: 'Formalizacion',
    etapas: ['formalizacion'],
    paises: ['Mexico', 'Colombia', 'Peru'],
    modalidad: 'Virtual',
    precio: '$180 USD',
    tipoServicio: 'Asesoria',
    paraQuien: 'Emprendimientos listos para operar formalmente.',
    problemasQueResuelve: ['Desconocimiento legal', 'Riesgo tributario', 'Falta de estructura documental'],
    duracion: '3 semanas',
    condiciones: [
      'Documento de identidad y datos fiscales actualizados.',
      'Definir representante legal del negocio.'
    ],
    categoriasRelacionadas: ['Formalizacion', 'Cumplimiento'],
    entregables: ['Checklist legal', 'Plan fiscal basico', 'Documentos guia'],
    consultorAsignable: 'Abogado corporativo / fiscal',
  },
  {
    id: 'svc-internacionalizacion',
    nombre: 'Estrategia de internacionalizacion',
    descripcion: 'Preparacion comercial y operativa para apertura de nuevos mercados.',
    categoria: 'Internacionalizacion',
    etapas: ['escalamiento', 'internacionalizacion'],
    paises: ['Regional'],
    modalidad: 'Hibrido',
    precio: 'Cotizacion',
    tipoServicio: 'Consultoria',
    paraQuien: 'Empresas con operaciones estables que buscan expandirse.',
    problemasQueResuelve: ['Falta de estrategia de entrada', 'Riesgo regulatorio internacional'],
    duracion: '6 semanas',
    condiciones: [
      'Negocio con ventas recurrentes comprobables.',
      'Equipo responsable de expansion definido.'
    ],
    categoriasRelacionadas: ['Internacionalizacion', 'Innovacion'],
    entregables: ['Analisis de mercado destino', 'Plan de entrada', 'Checklist regulatorio'],
    consultorAsignable: 'Consultor de comercio exterior',
  },
]

export const getServiceById = (serviceId) => {
  return serviceCatalog.find((service) => service.id === serviceId) || null
}

export const getStageLabelByValue = (stageValue) => {
  const stage = serviceStageTags.find((item) => item.value === stageValue)
  return stage ? stage.label : stageValue
}
