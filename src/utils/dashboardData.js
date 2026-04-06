import { buildDiagnosticResult } from './diagnosticResult'
import { getServiceRequests } from './serviceRequestsData'

const getLocalJson = (key) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const stageProgress = {
  Descubrimiento: 25,
  Validacion: 45,
  Crecimiento: 70,
  Consolidacion: 90,
}

const stageTasks = {
  Descubrimiento: [
    'Validar problema con 5 clientes potenciales.',
    'Definir propuesta de valor en una sola frase.',
    'Crear plan de trabajo de 30 dias.',
  ],
  Validacion: [
    'Estandarizar embudo comercial con metas semanales.',
    'Registrar indicadores de conversion por canal.',
    'Ajustar propuesta segun feedback de clientes.',
  ],
  Crecimiento: [
    'Implementar control de flujo de caja semanal.',
    'Formalizar roles y procesos clave del equipo.',
    'Definir plan comercial trimestral con metas.',
  ],
  Consolidacion: [
    'Definir estrategia de expansion regional.',
    'Optimizar procesos con indicadores operativos.',
    'Crear roadmap de innovacion para 6 meses.',
  ],
}

const stageSteps = {
  Descubrimiento: ['Validar problema', 'Diseñar propuesta', 'Probar con clientes iniciales'],
  Validacion: ['Mejorar conversion', 'Consolidar oferta', 'Organizar operacion'],
  Crecimiento: ['Fortalecer finanzas', 'Estandarizar procesos', 'Escalar ventas'],
  Consolidacion: ['Expandir mercado', 'Innovar productos', 'Optimizar rentabilidad'],
}

export const getDashboardData = () => {
  const userProfile = getLocalJson('user-profile') || {}
  const businessProfile = getLocalJson('business-profile') || {}
  const initialData = getLocalJson('diagnostico-inicial') || {}
  const maturityData = getLocalJson('diagnostico-madurez') || {}
  const serviceRequests = getServiceRequests()
  const upcomingSessions = getLocalJson('upcoming-sessions') || []

  const diagnostic = buildDiagnosticResult(initialData, maturityData)
  const stage = businessProfile.etapaActual || diagnostic.etapaDetectada
  const progress = stageProgress[stage] || 20

  const tareasPrioritarias = stageTasks[stage] || stageTasks.Descubrimiento
  const proximosPasos = stageSteps[stage] || stageSteps.Descubrimiento

  const alerts = []
  if (!initialData.nombreNegocio) {
    alerts.push('Completa los datos generales del diagnostico para personalizar mejor tu ruta.')
  }
  if ((maturityData.necesidades || []).length === 0) {
    alerts.push('No has seleccionado categorias de necesidad; esto mejora tus recomendaciones.')
  }
  if (serviceRequests.length === 0) {
    alerts.push('Aun no tienes solicitudes de servicio activas.')
  }

  return {
    usuarioNombre: userProfile.nombre || 'Usuario',
    negocioNombre: businessProfile.nombreNegocio || diagnostic.emprendimiento,
    etapaActual: stage,
    nivelMadurez: diagnostic.nivelMadurez,
    progresoGeneral: progress,
    tareasPrioritarias,
    proximosPasos,
    contenidosRecomendados: diagnostic.contenidosSugeridos,
    serviciosRecomendados: diagnostic.serviciosSugeridos,
    sesionesProximas: upcomingSessions,
    alertas: alerts,
    recomendaciones: diagnostic.recomendacionesInmediatas,
    solicitudesServicio: serviceRequests,
  }
}
