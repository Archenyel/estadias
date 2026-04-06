export const roadmapStageTemplates = {
  idea: {
    id: 'idea',
    nombre: 'Idea',
    descripcion: 'Clarificar el problema, el publico objetivo y la propuesta inicial.',
    tareas: ['Definir problema principal', 'Segmentar cliente ideal', 'Redactar propuesta de valor'],
    recursos: ['Plantilla de propuesta de valor', 'Guia de entrevista a clientes'],
  },
  validacion: {
    id: 'validacion',
    nombre: 'Validacion',
    descripcion: 'Validar demanda, solucion y disposicion de pago del cliente.',
    tareas: ['Probar con clientes reales', 'Medir conversion inicial', 'Ajustar oferta segun feedback'],
    recursos: ['Checklist de validacion comercial', 'Guia de experimentos de mercado'],
  },
  modeloNegocio: {
    id: 'modeloNegocio',
    nombre: 'Modelo de negocio',
    descripcion: 'Definir como el negocio genera y captura valor de forma sostenible.',
    tareas: ['Definir canales de venta', 'Estimar estructura de costos', 'Definir fuentes de ingreso'],
    recursos: ['Canvas de modelo de negocio', 'Guia de pricing inicial'],
  },
  formalizacion: {
    id: 'formalizacion',
    nombre: 'Formalizacion',
    descripcion: 'Estructurar aspectos legales, tributarios y administrativos.',
    tareas: ['Elegir figura legal', 'Crear plan tributario basico', 'Formalizar contratos base'],
    recursos: ['Guia legal para emprendedores', 'Checklist de formalizacion'],
  },
  comercializacion: {
    id: 'comercializacion',
    nombre: 'Comercializacion',
    descripcion: 'Acelerar ventas y consolidar procesos comerciales.',
    tareas: ['Definir embudo comercial', 'Implementar seguimiento de leads', 'Establecer metas de ventas'],
    recursos: ['Playbook comercial', 'Plantilla de seguimiento de leads'],
  },
  operacion: {
    id: 'operacion',
    nombre: 'Operacion',
    descripcion: 'Estandarizar operacion, calidad y control financiero.',
    tareas: ['Documentar procesos clave', 'Definir indicadores operativos', 'Controlar flujo de caja'],
    recursos: ['Manual de procesos', 'Plantilla de KPIs operativos'],
  },
  escalamiento: {
    id: 'escalamiento',
    nombre: 'Escalamiento',
    descripcion: 'Escalar capacidades para crecer sin perder calidad ni rentabilidad.',
    tareas: ['Automatizar tareas repetitivas', 'Optimizar estructura de equipo', 'Expandir canales rentables'],
    recursos: ['Guia de escalamiento', 'Toolkit de productividad empresarial'],
  },
  internacionalizacion: {
    id: 'internacionalizacion',
    nombre: 'Internacionalizacion',
    descripcion: 'Preparar la expansion a mercados internacionales.',
    tareas: ['Evaluar mercados objetivo', 'Adaptar propuesta a normativa local', 'Definir plan de entrada'],
    recursos: ['Guia de exportacion', 'Checklist de readiness internacional'],
  },
}

export const roadmapByUserType = {
  emprendedor: [
    'idea',
    'validacion',
    'modeloNegocio',
    'formalizacion',
    'comercializacion',
    'operacion',
    'escalamiento',
  ],
  empresa: [
    'validacion',
    'modeloNegocio',
    'formalizacion',
    'comercializacion',
    'operacion',
    'escalamiento',
    'internacionalizacion',
  ],
}
