import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'

type Flower = {
  id: number
  nev: string
  leiras: string
  ar: number
  keszlet: number
  kepUrl: string
  kategoriaId: number
}

function RendelesPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const flowerId = Number(searchParams.get('id'))

  const [flower, setFlower] = useState<Flower | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadFlower = async () => {
      if (!Number.isInteger(flowerId) || flowerId <= 0) {
        setError('Érvénytelen termékazonosító.')
        setLoading(false)
        return
      }

      try {
        const response = await fetch(`http://localhost:3000/api/flowers/${flowerId}`)

        if (!response.ok) {
          throw new Error('A termék adatai nem tölthetők be.')
        }

        const data = (await response.json()) as Flower
        setFlower(data)
        setQuantity(1)
      } catch (fetchError) {
        const message =
          fetchError instanceof Error ? fetchError.message : 'Ismeretlen hiba történt.'
        setError(message)
      } finally {
        setLoading(false)
      }
    }

    void loadFlower()
  }, [flowerId])

  const handleOrder = async (event: FormEvent) => {
    event.preventDefault()

    if (!flower) {
      return
    }

    const orderedQuantity = Math.max(1, Math.min(quantity, flower.keszlet))
    const newStock = flower.keszlet - orderedQuantity

    setSaving(true)

    try {
      const response = await fetch('http://localhost:3000/api/flowers', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: flower.id,
          keszlet: newStock,
        }),
      })

      if (!response.ok) {
        throw new Error('A megrendelés mentése sikertelen.')
      }

      window.alert('A megrendelés sikeresen rögzítve lett.')
      navigate('/flowers')
    } catch {
      window.alert('A megrendelés sikertelen volt.')
      navigate('/flowers')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0">Megrendelés</h1>
        <Link to="/flowers" className="btn btn-outline-secondary btn-sm">
          Vissza a termékekhez
        </Link>
      </div>

      {loading && <div className="alert alert-info">Betöltés...</div>}

      {error && !loading && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && flower && (
        <div className="card shadow-sm">
          <div className="card-body">
            <h2 className="h4">{flower.nev}</h2>
            <p className="text-secondary">{flower.leiras}</p>
            <p className="mb-1">
              <strong>Ár:</strong> {flower.ar} Ft
            </p>
            <p className="mb-4">
              <strong>Készlet:</strong> {flower.keszlet} db
            </p>

            {flower.keszlet > 0 ? (
              <form onSubmit={handleOrder} className="row g-3 align-items-end">
                <div className="col-12 col-md-4">
                  <label htmlFor="quantity" className="form-label">
                    Mennyiség
                  </label>
                  <input
                    id="quantity"
                    type="number"
                    className="form-control"
                    min={1}
                    max={flower.keszlet}
                    value={quantity}
                    onChange={(event) => {
                      const value = Number(event.target.value)
                      if (Number.isNaN(value)) {
                        setQuantity(1)
                        return
                      }

                      setQuantity(Math.max(1, Math.min(value, flower.keszlet)))
                    }}
                    required
                  />
                </div>

                <div className="col-12 col-md-auto">
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    Megrendelem
                  </button>
                </div>
              </form>
            ) : (
              <div className="alert alert-warning mb-0">
                Jelenleg nincs a termékből készleten, keresse fel oldalunkat később!
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  )
}

export default RendelesPage
