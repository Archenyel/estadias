import api from '../api/axios'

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

export const getDashboardData = async () => {
  const sessionUser = getLocalJson('user') || {}
  let serviceRequests = []
  const upcomingSessions = getLocalJson('upcoming-sessions') || []

  let profileResult = null
  let diagnosticResult = null
  try {
    const [profileResponse, diagnosticResponse, requestsResponse] = await Promise.all([
      api.get('/profile'),
      api.get('/diagnostic/result'),
      api.get('/service-requests')
    ])
    profileResult = profileResponse?.data?.data || null
    diagnosticResult = diagnosticResponse?.data?.data || null
    serviceRequests = requestsResponse?.data?.data || []
  } catch {
    try {
      const profileFallback = await api.get('/profile')
      profileResult = profileFallback?.data?.data || null
    } catch {
      profileResult = null
    }

    try {
      const diagnosticFallback = await api.get('/diagnostic/result')
      diagnosticResult = diagnosticFallback?.data?.data || null
    } catch {
      diagnosticResult = null
    }

    try {
      const requestsFallback = await api.get('/service-requests')
      serviceRequests = requestsFallback?.data?.data || []
    } catch {
      serviceRequests = []
    }
  }

  const stage = diagnosticResult?.stageDetected || profileResult?.business?.currentStage || 'Descubrimiento'
  const progress = stageProgress[stage] || 20

  const tareasPrioritarias = stageTasks[stage] || stageTasks.Descubrimiento
  const proximosPasos = stageSteps[stage] || stageSteps.Descubrimiento
  const solicitudesActivas = serviceRequests.filter((item) => item.estado !== 'finalizado').length

  const alerts = []
  if (!diagnosticResult) {
    alerts.push('Completa tu diagnostico para activar recomendaciones personalizadas en tu panel.')
  }
  if (serviceRequests.length === 0) {
    alerts.push('Aun no tienes solicitudes de servicio activas.')
  }

  return {
    usuarioNombre: profileResult?.user?.firstName || sessionUser.name || 'Usuario',
    negocioNombre: diagnosticResult?.businessName || profileResult?.business?.businessName || 'Tu emprendimiento',
    etapaActual: stage,
    nivelMadurez: diagnosticResult?.maturityLevel || 'Inicial',
    progresoGeneral: progress,
    tareasPrioritarias,
    proximosPasos,
    contenidosRecomendados: diagnosticResult?.suggestedContents || [],
    serviciosRecomendados: diagnosticResult?.suggestedServices || [],
    sesionesProximas: upcomingSessions,
    alertas: alerts,
    recomendaciones: diagnosticResult?.immediateRecommendations || [],
    solicitudesServicio: serviceRequests,
    pendientesResumen: [
      `${tareasPrioritarias.length} tareas prioritarias activas`,
      `${solicitudesActivas} solicitudes de servicio activas`
    ],
    metricasResumen: {
      tareasActivas: tareasPrioritarias.length,
      solicitudesActivas,
      alertasActivas: alerts.length
    }
  }
}
