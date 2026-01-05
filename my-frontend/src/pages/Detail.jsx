import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

const API_URL = 'http://localhost/PWEB/Be'

export default function DetailPage() {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  useEffect(() => {
    if (id) loadById(id)
  }, [id])

  const loadById = async (searchId) => {
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/read_by_id.php?id=${encodeURIComponent(searchId)}`)
      const result = await res.json()
      if (result.success) {
        // backend mungkin mengembalikan object atau array
        if (Array.isArray(result.data)) setData(result.data[0] ?? null)
        else setData(result.data || null)
      } else {
        setData(null)
        setMessage({ type: 'error', text: result.message || 'Data tidak ditemukan' })
      }
    } catch (err) {
      console.error('Error loading detail:', err)
      setMessage({ type: 'error', text: 'Terjadi kesalahan saat memuat data' })
    } finally {
      setLoading(false)
      // clear message after a while
      setTimeout(() => setMessage({ type: '', text: '' }), 3000)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link to="/tampilkan" className="px-3 py-2 bg-gray-200 rounded-md hover:bg-gray-300">← Kembali</Link>
      </div>

      {message.text && (
        <div className={`mb-6 p-4 rounded-lg shadow-md ${message.type === 'success' ? 'bg-green-100 text-green-800 border-l-4 border-green-500' : 'bg-red-100 text-red-800 border-l-4 border-red-500'}`}>
          <div className="flex items-center">
            <span className="text-xl mr-2">{message.type === 'success' ? '✅' : '❌'}</span>
            <span className="font-medium">{message.text}</span>
          </div>
        </div>
      )}

      {loading ? (
        <div className="p-8 bg-white rounded shadow text-center">Memuat...</div>
      ) : !data ? (
        <div className="p-8 bg-white rounded shadow text-center">Data tidak ditemukan</div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-6">
            <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-gray-200">
              {data.foto ? (
                <img src={`/uploads/${data.foto}`} alt={data.nama} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                  <svg className="w-10 h-10 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>

            <div>
              <h3 className="text-xl font-bold">{data.nama}</h3>
              <p className="text-sm text-gray-600">NPM: <span className="font-medium">{data.npm}</span></p>
              <p className="text-sm text-gray-600">Kelas: <span className="font-medium">{data.kelas}</span></p>
              <p className="text-sm text-gray-600">ID: <span className="font-medium">{data.id}</span></p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
