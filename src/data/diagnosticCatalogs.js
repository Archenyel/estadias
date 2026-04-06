export const sectorCatalog = [
  'Agroindustria',
  'Alimentos y bebidas',
  'Comercio minorista',
  'Construccion',
  'Educacion',
  'Finanzas',
  'Manufactura',
  'Salud y bienestar',
  'Servicios profesionales',
  'Tecnologia',
  'Turismo y hospitalidad',
  'Otro',
]

export const countryCatalog = [
  'Argentina',
  'Bolivia',
  'Chile',
  'Colombia',
  'Costa Rica',
  'Ecuador',
  'El Salvador',
  'Espana',
  'Guatemala',
  'Honduras',
  'Mexico',
  'Nicaragua',
  'Panama',
  'Paraguay',
  'Peru',
  'Republica Dominicana',
  'Uruguay',
  'Venezuela',
]

export const baseStages = [
  'Idea',
  'Validacion inicial',
  'Primeras ventas',
  'Crecimiento',
  'Consolidacion',
]

export const maturityQuestions = [
  {
    id: 'estadoOperacion',
    label: 'Estado del negocio',
    options: [
      { value: 'idea', label: 'Tengo solo una idea' },
      { value: 'piloto', label: 'Estoy en piloto / pruebas' },
      { value: 'opera', label: 'Ya opero de forma regular' },
    ],
  },
  {
    id: 'validacionClientes',
    label: 'Validacion de clientes',
    options: [
      { value: 'no', label: 'Aun no he validado clientes' },
      { value: 'parcial', label: 'Tengo validacion parcial' },
      { value: 'si', label: 'Si, ya valide clientes' },
    ],
  },
  {
    id: 'formalizacion',
    label: 'Formalizacion',
    options: [
      { value: 'no', label: 'No estoy formalizado' },
      { value: 'en-proceso', label: 'Estoy en proceso de formalizacion' },
      { value: 'si', label: 'Si, estoy formalizado' },
    ],
  },
  {
    id: 'estructuraFinanciera',
    label: 'Estructura financiera',
    options: [
      { value: 'no', label: 'No tengo estructura financiera' },
      { value: 'basica', label: 'Tengo una estructura basica' },
      { value: 'solida', label: 'Tengo una estructura financiera solida' },
    ],
  },
]

export const needCategories = [
  { value: 'ventas', label: 'Ventas y comercializacion' },
  { value: 'legal', label: 'Legal y formalizacion' },
  { value: 'innovacion', label: 'Innovacion y desarrollo de producto' },
  { value: 'exportacion', label: 'Exportacion e internacionalizacion' },
  { value: 'procesos', label: 'Procesos y operaciones' },
  { value: 'finanzas', label: 'Finanzas y flujo de caja' },
  { value: 'marketing', label: 'Marketing digital y marca' },
]

export const priorityObjectives = [
  'Conseguir mis primeros clientes',
  'Aumentar ventas',
  'Formalizar mi negocio',
  'Ordenar finanzas',
  'Estandarizar procesos',
  'Prepararme para exportar',
]
