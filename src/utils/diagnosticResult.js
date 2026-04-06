import { needCategories } from '../data/diagnosticCatalogs'

const stageConfig = {
  descubrimiento: {
    immediateRecommendations: [
      'Definir propuesta de valor y problema principal a resolver.',
      'Validar con entrevistas a clientes potenciales en las proximas 2 semanas.',
      'Establecer una meta clara de validacion comercial.',
    ],
    suggestedServices: ['Mentoria inicial', 'Capacitacion en modelo de negocio', 'Asesoria legal basica'],
    suggestedContents: ['Guia de validacion temprana', 'Plantilla de propuesta de valor', 'Checklist de formalizacion inicial'],
  },
  validacion: {
    immediateRecommendations: [
      'Estandarizar proceso de captacion y seguimiento comercial.',
      'Medir conversion y tasa de recompra de clientes iniciales.',
      'Definir estructura operativa minima para crecer.',
    ],
    suggestedServices: ['Consultoria comercial', 'Acompanamiento de procesos', 'Capacitacion en marketing'],
    suggestedContents: ['Playbook de ventas B2B/B2C', 'Tablero de metricas clave', 'Plantilla de proceso comercial'],
  },
  crecimiento: {
    immediateRecommendations: [
      'Fortalecer control financiero y flujo de caja mensual.',
      'Formalizar politicas y roles operativos del equipo.',
      'Priorizar un canal de crecimiento sostenible.',
    ],
    suggestedServices: ['Consultoria financiera', 'Diseno de procesos', 'Asesoria en escalamiento'],
    suggestedContents: ['Guia de flujo de caja', 'Kit de estandarizacion operativa', 'Marco de priorizacion de crecimiento'],
  },
  consolidacion: {
    immediateRecommendations: [
      'Optimizar eficiencia operacional con indicadores de productividad.',
      'Explorar expansion a nuevos mercados o segmentos.',
      'Implementar hoja de ruta de innovacion y diferenciacion.',
    ],
    suggestedServices: ['Consultoria de expansion', 'Programa de innovacion', 'Asesoria en internacionalizacion'],
    suggestedContents: ['Guia de expansion internacional', 'Framework de innovacion', 'Manual de gobierno corporativo PyME'],
  },
}

const scoreByAnswer = {
  estadoOperacion: { idea: 0, piloto: 10, opera: 20 },
  validacionClientes: { no: 0, parcial: 10, si: 20 },
  formalizacion: { no: 0, 'en-proceso': 10, si: 15 },
  estructuraFinanciera: { no: 0, basica: 10, solida: 15 },
}

const toPercentage = (rawScore, maxScore) => Math.round((rawScore / maxScore) * 100)

const getMaturityLevel = (score) => {
  if (score <= 30) return 'Inicial'
  if (score <= 60) return 'En desarrollo'
  if (score <= 80) return 'En crecimiento'
  return 'Avanzada'
}

const getAttentionAreas = (selectedNeeds = []) => {
  return needCategories
    .filter((item) => selectedNeeds.includes(item.value))
    .map((item) => item.label)
}

export const buildDiagnosticResult = (initialData = {}, maturityData = {}) => {
  const rawScore =
    (scoreByAnswer.estadoOperacion[maturityData.estadoOperacion] || 0) +
    (scoreByAnswer.validacionClientes[maturityData.validacionClientes] || 0) +
    (scoreByAnswer.formalizacion[maturityData.formalizacion] || 0) +
    (scoreByAnswer.estructuraFinanciera[maturityData.estructuraFinanciera] || 0) +
    Math.min((maturityData.necesidades?.length || 0) * 4, 20)

  const score = toPercentage(rawScore, 90)
  const stageKey = maturityData.clasificacion || 'descubrimiento'
  const stageLabel = maturityData.clasificacionLabel || 'Descubrimiento'
  const config = stageConfig[stageKey] || stageConfig.descubrimiento

  return {
    emprendimiento: initialData.nombreNegocio || 'Tu emprendimiento',
    etapaDetectada: stageLabel,
    nivelMadurez: getMaturityLevel(score),
    score,
    principalesAreas: getAttentionAreas(maturityData.necesidades),
    recomendacionesInmediatas: config.immediateRecommendations,
    serviciosSugeridos: config.suggestedServices,
    contenidosSugeridos: config.suggestedContents,
    objetivoPrincipal: maturityData.objetivoPrincipal || 'Sin objetivo definido',
  }
}
