import { useEffect, useState } from 'react'
import { Cre6d_tjabosService } from './generated/services/Cre6d_tjabosService'
import type { Cre6d_tjabos } from './generated/models/Cre6d_tjabosModel'

const App = () => {
  const [records, setRecords] = useState<Cre6d_tjabos[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const loadTjabos = async () => {
    try {
      const result = await Cre6d_tjabosService.getAll({ top: 10 })
      if (result.data) {
        console.log(result.data)
        setRecords(result.data)
      }
    } catch (err) {
      console.error(err)
      setError(err instanceof Error ? err.message : 'Failed to load records')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTjabos()
  }, [])

  if (loading) return <p>Loading Dataverse records...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Dataverse Records ({records.length})</h1>
      <ul>
        {records.map((item) => (
          <li key={item.cre6d_tjaboid}>{item.cre6d_tjaboname}</li>
        ))}
      </ul>
    </main>
  )
}

export default App