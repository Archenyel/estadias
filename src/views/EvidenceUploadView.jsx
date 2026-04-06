export const EvidenceUploadView = () => {
  return (
    <section className="row justify-content-center">
      <div className="col-12 col-lg-9">
        <div className="card border-0 shadow-sm">
          <div className="card-body p-4 p-md-5">
            <h1 className="h3 fw-bold mb-3">Cargar evidencia</h1>
            <p className="text-muted mb-4">
              Adjunta documentos, enlaces o evidencias relacionadas con tus avances.
            </p>
            <div className="mb-3">
              <label htmlFor="evidencia" className="form-label">
                Archivo o enlace
              </label>
              <input id="evidencia" className="form-control" placeholder="URL o nombre de archivo" />
            </div>
            <button className="btn btn-primary" type="button">
              Guardar evidencia
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
