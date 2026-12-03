import { useEffect, useState } from 'react'
import { AccountsService } from './generated/services/AccountsService'
import type { Accounts } from './generated/models/AccountsModel'

const App = () => {
  const [records, setRecords] = useState<Accounts[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadRecords = async () => {
      try {
        const result = await AccountsService.getAll({ top: 10 })
        if (result.data) {
          setRecords(result.data)
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load records')
      } finally {
        setLoading(false)
      }
    }

    loadRecords()
  }, [])

  if (loading) return <p>Loading Dataverse records...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Dataverse Records ({records.length})</h1>
      <ul>
        {records.map((item) => (
          <li key={item.accountid}>{item.name}</li>
        ))}
      </ul>
    </main>
  )
}

export default App