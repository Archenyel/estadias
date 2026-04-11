import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import api from '../api/axios'

const stageOptions = [
  'idea',
  'validacion',
  'modeloNegocio',
  'formalizacion',
  'comercializacion',
  'operacion',
  'escalamiento',
  'internacionalizacion',
  'descubrimiento',
  'sin_diagnostico',
]

const toDate = (value) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Sin fecha'
  return date.toLocaleString('es-MX', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export const AdminUserDetailView = () => {
  const { userId = '' } = useParams()
  const [searchParams] = useSearchParams()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [data, setData] = useState(null)
  const [isEditing, setIsEditing] = useState(searchParams.get('edit') === '1')
  const [saving, setSaving] = useState(false)
  const [editingStage, setEditingStage] = useState('')

  const [formData, setFormData] = useState({
    name: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    userType: '',
    status: '',
    businessName: '',
    sector: '',
    currentStage: '',
    description: '',
    objectives: '',
    websiteSocial: '',
  })

  const loadDetail = async () => {
    try {
      setLoading(true)
      const { data: response } = await api.get(`/admin/users/${userId}`)
      const payload = response?.data
      setData(payload)
      setEditingStage(payload?.business?.currentStage || payload?.roadmap?.stage || '')
      setFormData({
        name: payload?.user?.name || '',
        lastName: payload?.user?.lastName || '',
        email: payload?.user?.email || '',
        phone: payload?.user?.phone || '',
        country: payload?.user?.country || '',
        userType: payload?.user?.userType || '',
        status: payload?.user?.status || 'activo',
        businessName: payload?.business?.businessName || '',
        sector: payload?.business?.sector || '',
        currentStage: payload?.business?.currentStage || '',
        description: payload?.business?.description || '',
        objectives: payload?.business?.objectives || '',
        websiteSocial: payload?.business?.websiteSocial || '',
      })
      setError('')
    } catch (requestError) {
      setData(null)
      setError(requestError?.response?.data?.message || 'No se pudo cargar el detalle del usuario')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDetail()
  }, [userId])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      await api.put(`/admin/users/${userId}`, formData)
      setIsEditing(false)
      await loadDetail()
      alert('Datos actualizados correctamente.')
    } catch (requestError) {
      alert(requestError?.response?.data?.message || 'No se pudo guardar los cambios')
    } finally {
      setSaving(false)
    }
  }

  const handleChangeStage = async () => {
    if (!editingStage) {
      alert('Selecciona una etapa para actualizar.')
      return
    }

    try {
      await api.patch(`/admin/users/${userId}/stage`, { stage: editingStage })
      await loadDetail()
      alert('Etapa actualizada correctamente.')
    } catch (requestError) {
      alert(requestError?.response?.data?.message || 'No se pudo actualizar la etapa')
    }
  }

  const diagnosticNeeds = useMemo(() => {
    return Array.isArray(data?.diagnostic?.needs) ? data.diagnostic.needs : []
  }, [data])

  if (loading) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-xl-10">
          <div className="alert alert-info">Cargando detalle del usuario...</div>
        </div>
      </section>
    )
  }

  if (!data) {
    return (
      <section className="row justify-content-center">
        <div className="col-12 col-xl-10">
          <div className="alert alert-warning">{error || 'No se encontro el usuario solicitado.'}</div>
          <Link to="/admin/usuarios" className="btn btn-primary">Volver a usuarios</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="row justify-content-center">
      <div className="col-12 col-xl-10">
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-2">Detalle de usuario en administracion</h1>
            <p className="text-muted mb-0">Vista integral del expediente y progreso del usuario.</p>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h2 className="h5 mb-3">Datos del usuario</h2>
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label">Nombre</label>
                <input className="form-control" name="name" value={formData.name} onChange={handleChange} disabled={!isEditing} />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label">Apellido</label>
                <input className="form-control" name="lastName" value={formData.lastName} onChange={handleChange} disabled={!isEditing} />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label">Correo</label>
                <input className="form-control" name="email" value={formData.email} onChange={handleChange} disabled={!isEditing} />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label">Telefono</label>
                <input className="form-control" name="phone" value={formData.phone} onChange={handleChange} disabled={!isEditing} />
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label">Pais</label>
                <input className="form-control" name="country" value={formData.country} onChange={handleChange} disabled={!isEditing} />
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label">Tipo usuario</label>
                <select className="form-select" name="userType" value={formData.userType} onChange={handleChange} disabled={!isEditing}>
                  <option value="emprendedor">emprendedor</option>
                  <option value="empresa">empresa</option>
                  <option value="consultor">consultor</option>
                  <option value="admin">admin</option>
                </select>
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label">Estatus</label>
                <select className="form-select" name="status" value={formData.status} onChange={handleChange} disabled={!isEditing}>
                  <option value="activo">activo</option>
                  <option value="inactivo">inactivo</option>
                </select>
              </div>
            </div>
            <p className="text-muted mt-3 mb-0">Fecha de alta: {toDate(data.user.createdAt)}</p>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h2 className="h5 mb-3">Datos del negocio</h2>
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label">Nombre negocio</label>
                <input className="form-control" name="businessName" value={formData.businessName} onChange={handleChange} disabled={!isEditing} />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label">Sector</label>
                <input className="form-control" name="sector" value={formData.sector} onChange={handleChange} disabled={!isEditing} />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label">Etapa actual</label>
                <input className="form-control" name="currentStage" value={formData.currentStage} onChange={handleChange} disabled={!isEditing} />
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label">Web o redes</label>
                <input className="form-control" name="websiteSocial" value={formData.websiteSocial} onChange={handleChange} disabled={!isEditing} />
              </div>
              <div className="col-12">
                <label className="form-label">Descripcion</label>
                <textarea className="form-control" rows="2" name="description" value={formData.description} onChange={handleChange} disabled={!isEditing} />
              </div>
              <div className="col-12">
                <label className="form-label">Objetivos</label>
                <textarea className="form-control" rows="2" name="objectives" value={formData.objectives} onChange={handleChange} disabled={!isEditing} />
              </div>
            </div>
          </div>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-12 col-lg-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <h2 className="h5">Resultado del diagnostico</h2>
                <ul className="mb-0">
                  <li>Clasificacion: {data.diagnostic.classification || 'No disponible'}</li>
                  <li>Operacion: {data.diagnostic.operationStatus || 'No disponible'}</li>
                  <li>Validacion cliente: {data.diagnostic.clientValidation || 'No disponible'}</li>
                  <li>Formalizacion: {data.diagnostic.formalizationStatus || 'No disponible'}</li>
                  <li>Estructura financiera: {data.diagnostic.financialStructure || 'No disponible'}</li>
                  <li>Objetivo principal: {data.diagnostic.primaryObjective || 'No disponible'}</li>
                </ul>
                {diagnosticNeeds.length > 0 ? (
                  <>
                    <p className="mt-3 mb-1 fw-semibold">Necesidades:</p>
                    <ul className="mb-0">
                      {diagnosticNeeds.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-6" id="roadmap">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <h2 className="h5">Roadmap y progreso</h2>
                <p className="mb-2">Etapa: {data.roadmap.stage}</p>
                <div className="d-flex justify-content-between mb-1">
                  <span>Progreso estimado</span>
                  <span>{data.roadmap.progressPercent}%</span>
                </div>
                <div className="progress mb-3" role="progressbar" aria-valuenow={data.roadmap.progressPercent} aria-valuemin="0" aria-valuemax="100">
                  <div className="progress-bar" style={{ width: `${data.roadmap.progressPercent}%` }} />
                </div>
                <ul className="mb-3">
                  <li>Servicios completados: {data.roadmap.completedServices}</li>
                  <li>Evidencias con tarea asociada: {data.roadmap.relatedTaskEvidence}</li>
                </ul>
                <div className="d-flex gap-2 align-items-end flex-wrap">
                  <div>
                    <label className="form-label">Cambiar etapa</label>
                    <select className="form-select" value={editingStage} onChange={(e) => setEditingStage(e.target.value)}>
                      {stageOptions.map((item) => (
                        <option key={item} value={item}>{item}</option>
                      ))}
                    </select>
                  </div>
                  <button type="button" className="btn btn-outline-primary" onClick={handleChangeStage}>
                    Cambiar etapa
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h2 className="h5">Servicios solicitados</h2>
            {data.serviceRequests.length > 0 ? (
              <ul className="mb-0">
                {data.serviceRequests.map((item) => (
                  <li key={item.id}>
                    {item.serviceName} - {item.status} - {toDate(item.createdAt)}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted mb-0">Sin solicitudes registradas.</p>
            )}
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4" id="expediente">
          <div className="card-body p-4">
            <h2 className="h5">Evidencias cargadas</h2>
            {data.evidences.length > 0 ? (
              <ul className="mb-0">
                {data.evidences.map((item) => (
                  <li key={item.id}>
                    <a href={item.driveUrl} target="_blank" rel="noreferrer">{item.title}</a>
                    {' - '}
                    {item.documentType}
                    {' - '}
                    {toDate(item.createdAt)}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted mb-0">No hay evidencias registradas.</p>
            )}
          </div>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <button type="button" className="btn btn-outline-primary" onClick={() => setIsEditing(true)} disabled={isEditing}>
            Editar datos
          </button>
          <button type="button" className="btn btn-primary" onClick={handleSave} disabled={!isEditing || saving}>
            {saving ? 'Guardando...' : 'Guardar cambios'}
          </button>
          <a href="#expediente" className="btn btn-outline-secondary">Revisar expediente</a>
          <Link to="/admin/usuarios" className="btn btn-link">Volver a gestion de usuarios</Link>
        </div>
      </div>
    </section>
  )
}
