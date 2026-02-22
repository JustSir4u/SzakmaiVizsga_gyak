import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

type Flower = {
  id: number
  nev: string
  leiras: string
  ar: number
  keszlet: number
  kepUrl: string
  kategoriaId: number
}

function FlowersPage() {
  const [flowers, setFlowers] = useState<Flower[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadFlowers = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/flowers')

        if (!response.ok) {
          throw new Error('A termékek lekérése sikertelen.')
        }

        const data = (await response.json()) as Flower[]
        setFlowers(data)
      } catch (fetchError) {
        const message =
          fetchError instanceof Error ? fetchError.message : 'Ismeretlen hiba történt.'
        setError(message)
      } finally {
        setLoading(false)
      }
    }

    void loadFlowers()
  }, [])

  return (
    <main className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0">Virágbolt termékei</h1>
        <Link to="/" className="btn btn-outline-secondary btn-sm">
          Vissza a kezdőlapra
        </Link>
      </div>

      {loading && <div className="alert alert-info">Betöltés...</div>}

      {error && !loading && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && (
        <div className="row g-3">
          {flowers.map((flower) => (
            <div key={flower.id} className="col-12 col-md-6 col-xl-4">
              <div className="card h-100">
                <Link to={`/rendeles?id=${flower.id}`}>
                  <img
                    src={flower.kepUrl}
                    className="card-img-top"
                    alt={flower.nev}
                    style={{ height: '220px', objectFit: 'cover' }}
                  />
                </Link>
                <div className="card-body">
                  <h2 className="h5 card-title">{flower.nev}</h2>
                  <p className="card-text text-secondary">{flower.leiras}</p>
                  <p className="mb-1">
                    <strong>Ár:</strong> {flower.ar} Ft
                  </p>
                  <p className="mb-0">
                    <strong>Készlet:</strong> {flower.keszlet} db
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

export default FlowersPage
