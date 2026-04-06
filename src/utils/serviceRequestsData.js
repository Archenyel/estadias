const STORAGE_KEY = 'service-requests'

const defaultServiceRequests = [
  {
    id: 'sr-001',
    nombreServicio: 'Consultoria comercial inicial',
    fechaSolicitud: '2026-03-20',
    estado: 'en revision',
    consultorAsignado: '',
    proximaAccion: 'Validar alcance de la asesoria en una llamada de discovery.',
    notasClave: [
      'Usuario requiere fortalecer captacion de clientes en canal digital.',
      'Se espera propuesta de trabajo en 48 horas.',
    ],
    fechasImportantes: [
      { etiqueta: 'Solicitud creada', fecha: '2026-03-20' },
      { etiqueta: 'Revision inicial', fecha: '2026-03-22' },
    ],
    entregables: [],
    sesionesAsociadas: [],
    historial: [
      {
        fecha: '2026-03-20',
        estado: 'solicitado',
        detalle: 'Solicitud registrada por el usuario.',
      },
      {
        fecha: '2026-03-22',
        estado: 'en revision',
        detalle: 'Equipo de servicios revisa disponibilidad de consultor.',
      },
    ],
  },
  {
    id: 'sr-002',
    nombreServicio: 'Capacitacion en flujo de caja',
    fechaSolicitud: '2026-03-10',
    estado: 'en proceso',
    consultorAsignado: 'Ana Perez',
    proximaAccion: 'Completar segunda sesion de trabajo y validar plantilla financiera.',
    notasClave: [
      'El equipo ya cargo informacion historica de ingresos/egresos.',
      'Se requiere seguimiento semanal por 1 mes.',
    ],
    fechasImportantes: [
      { etiqueta: 'Solicitud creada', fecha: '2026-03-10' },
      { etiqueta: 'Asignacion de consultor', fecha: '2026-03-12' },
      { etiqueta: 'Sesion 1 completada', fecha: '2026-03-15' },
    ],
    entregables: [
      { id: 'ent-201', nombre: 'Plantilla flujo de caja personalizada.xlsx', url: '#' },
    ],
    sesionesAsociadas: [
      { id: 'ses-900', fecha: '2026-03-15', tema: 'Diagnostico financiero inicial' },
      { id: 'ses-901', fecha: '2026-04-09', tema: 'Plan de ajustes y seguimiento' },
    ],
    historial: [
      {
        fecha: '2026-03-10',
        estado: 'solicitado',
        detalle: 'Solicitud registrada por el usuario.',
      },
      {
        fecha: '2026-03-11',
        estado: 'en revision',
        detalle: 'Equipo valida disponibilidad de agenda.',
      },
      {
        fecha: '2026-03-12',
        estado: 'asignado',
        detalle: 'Consultora Ana Perez asignada al caso.',
      },
      {
        fecha: '2026-03-15',
        estado: 'en proceso',
        detalle: 'Sesion inicial completada y plan de trabajo definido.',
      },
    ],
  },
]

const statusLabelMap = {
  solicitado: 'Solicitado',
  'en revision': 'En revision',
  asignado: 'Asignado',
  'en proceso': 'En proceso',
  finalizado: 'Finalizado',
}

const readMap = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const writeMap = (value) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
}

export const getServiceRequests = () => {
  const existing = readMap()
  if (!existing || !Array.isArray(existing) || existing.length === 0) {
    writeMap(defaultServiceRequests)
    return defaultServiceRequests
  }
  return existing
}

export const getServiceRequestById = (requestId) => {
  const requests = getServiceRequests()
  return requests.find((item) => item.id === requestId) || null
}

export const getStatusLabel = (status) => {
  return statusLabelMap[status] || status
}

const formatDate = (date) => {
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export const createServiceRequest = ({ service, objetivo, necesidad, modalidadDeseada, comentarios, contacto }) => {
  const requests = getServiceRequests()
  const now = new Date()
  const dateText = formatDate(now)
  const nextNumber = requests.length + 1
  const id = `sr-${String(nextNumber).padStart(3, '0')}`

  const newRequest = {
    id,
    nombreServicio: service.nombre,
    fechaSolicitud: dateText,
    estado: 'solicitado',
    consultorAsignado: '',
    proximaAccion: 'Nuestro equipo revisara tu solicitud y te contactara pronto.',
    objetivoUsuario: objetivo,
    necesidadEscrita: necesidad,
    modalidadDeseada,
    comentariosAdicionales: comentarios,
    contacto,
    notasClave: [
      `Objetivo declarado: ${objetivo}`,
      `Modalidad preferida: ${modalidadDeseada}`,
    ],
    fechasImportantes: [{ etiqueta: 'Solicitud creada', fecha: dateText }],
    entregables: [],
    sesionesAsociadas: [],
    historial: [
      {
        fecha: dateText,
        estado: 'solicitado',
        detalle: 'Solicitud enviada por el usuario desde el catalogo de servicios.',
      },
    ],
  }

  const updated = [newRequest, ...requests]
  writeMap(updated)
  return newRequest
}
