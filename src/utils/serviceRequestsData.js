const statusLabelMap = {
  solicitado: 'Solicitado',
  'en revision': 'En revision',
  asignado: 'Asignado',
  'en proceso': 'En proceso',
  finalizado: 'Finalizado',
}

const statusBadgeClassMap = {
  solicitado: 'bg-secondary-subtle text-secondary-emphasis border border-secondary-subtle',
  'en revision': 'bg-warning-subtle text-warning-emphasis border border-warning-subtle',
  asignado: 'bg-info-subtle text-info-emphasis border border-info-subtle',
  'en proceso': 'bg-primary-subtle text-primary-emphasis border border-primary-subtle',
  finalizado: 'bg-success-subtle text-success-emphasis border border-success-subtle'
}

export const getStatusLabel = (status) => {
  return statusLabelMap[status] || status
}

export const getStatusBadgeClass = (status) => {
  return statusBadgeClassMap[status] || statusBadgeClassMap.solicitado
}
