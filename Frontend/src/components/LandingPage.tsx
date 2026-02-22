import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4 p-md-5 text-center">
              <h1 className="display-5 fw-bold mb-3">Virágbolt webalkalmazás</h1>
              <p className="lead text-secondary mb-4">
                Üdvözlünk! Ez a rendszer kategóriák és áruk kezelésére készült.
              </p>
              <div className="d-flex flex-wrap justify-content-center gap-2">
                <span className="badge text-bg-primary px-3 py-2">Kategóriák</span>
                <span className="badge text-bg-success px-3 py-2">Áruk</span>
                <span className="badge text-bg-warning px-3 py-2">Készletkezelés</span>
              </div>
              <div className="mt-4">
                <Link to="/flowers" className="btn btn-outline-primary">
                  Virágbolt termékei
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default LandingPage
