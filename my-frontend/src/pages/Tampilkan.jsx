import { useEffect, useState } from 'react'
import Tabel from '../components/Tabel.jsx'
import FormInput from '../components/FormInput.jsx'

const API_URL = 'http://localhost/PWEB/Be'

export default function TampilkanPage() {
	const [data, setData] = useState([])
	const [loading, setLoading] = useState(false)
	const [editing, setEditing] = useState(null)
	const [message, setMessage] = useState({ type: '', text: '' })

	const showMessage = (type, text) => {
		setMessage({ type, text })
		setTimeout(() => setMessage({ type: '', text: '' }), 3000)
	}

	const loadData = async () => {
		setLoading(true)
		try {
			const res = await fetch(`${API_URL}/read.php`)
			const result = await res.json()
			if (result.success) setData(result.data)
		} catch (err) {
			console.error('Error loading data:', err)
			showMessage('error', 'Gagal memuat data')
		} finally {
			setLoading(false)
		}
	}

	const [searchId, setSearchId] = useState('')

	const handleSearch = async () => {
		if (!searchId.trim()) {
			showMessage('error', 'Masukkan ID untuk mencari')
			return
		}
		setLoading(true)
		try {
			const res = await fetch(`${API_URL}/read_by_id.php?id=${encodeURIComponent(searchId)}`)
			const result = await res.json()
			if (result.success) {
				// backend bisa mengembalikan object atau array
				if (Array.isArray(result.data)) setData(result.data)
				else if (result.data) setData([result.data])
				else setData([])
			} else {
				setData([])
				showMessage('error', result.message || 'Data tidak ditemukan')
			}
		} catch (err) {
			console.error('Error searching by id:', err)
			showMessage('error', 'Terjadi kesalahan saat mencari')
		} finally {
			setLoading(false)
		}
	}

	const clearSearch = async () => {
		setSearchId('')
		await loadData()
	}

	useEffect(() => { loadData() }, [])

	// `skipConfirm` akan true jika pemanggil sudah menampilkan modal konfirmasi
	const handleDelete = async (id, skipConfirm = false) => {
		if (!skipConfirm) {
			if (!confirm('Apakah Anda yakin ingin menghapus data ini?')) return
		}
		try {
			const res = await fetch(`${API_URL}/delete.php?id=${id}`, { method: 'DELETE' })
			const result = await res.json()
			if (result.success) {
				showMessage('success', 'Data berhasil dihapus!')
				await loadData()
			} else {
				showMessage('error', result.message || 'Gagal menghapus data')
			}
		} catch (err) {
			console.error('Error deleting:', err)
			showMessage('error', 'Terjadi kesalahan saat menghapus')
		}
	}

	const handleEdit = (item) => {
		setEditing(item)
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	const handleUpdate = async (formData) => {
		if (!editing) return
		const formToSend = new FormData()
		formToSend.append('id', editing.id)
		formToSend.append('npm', formData.npm)
		formToSend.append('nama', formData.nama)
		formToSend.append('kelas', formData.kelas)

		// If user requested to remove existing photo, send a flag the backend can use to delete it
		if (formData.removePhoto) {
			formToSend.append('remove_photo', '1')
		}
		// If a new file was selected, append it (will replace existing file)
		if (formData.foto instanceof File) formToSend.append('foto', formData.foto)

		try {
			const res = await fetch(`${API_URL}/update.php`, { method: 'POST', body: formToSend })
			const result = await res.json()
			if (result.success) {
				showMessage('success', 'Data berhasil diupdate!')
				setEditing(null)
				await loadData()
			} else {
				showMessage('error', result.message || 'Gagal mengupdate data')
			}
		} catch (err) {
			console.error('Error updating:', err)
			showMessage('error', 'Terjadi kesalahan saat mengupdate')
		}
	}

	return (
		<div className="container mx-auto px-4 py-8">
			<h2 className="text-2xl font-bold mb-6">📋 Halaman Tampilkan Daftar Mahasiswa</h2>

			{/* Search bar by ID */}
			<div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:gap-3">
				<div className="flex items-center gap-2 w-full sm:w-auto">
					<input
						type="text"
						placeholder="Cari berdasarkan ID..."
						value={searchId}
						onChange={(e) => setSearchId(e.target.value)}
						onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
						className="w-full sm:w-64 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
					<button onClick={handleSearch} className="px-4 py-2 bg-blue-600 cursor-pointer text-white rounded-md hover:bg-blue-700">Cari</button>
					<button onClick={clearSearch} className="px-4 py-2 bg-gray-200 cursor-pointer text-gray-700 rounded-md hover:bg-gray-300">Reset</button>
				</div>
			</div>

			{message.text && (
				<div className={`mb-6 p-4 rounded-lg shadow-md ${
					message.type === 'success' ? 'bg-green-100 text-green-800 border-l-4 border-green-500' : 'bg-red-100 text-red-800 border-l-4 border-red-500'
				}`}>
					<div className="flex items-center">
						<span className="text-xl mr-2">{message.type === 'success' ? '✅' : '❌'}</span>
						<span className="font-medium">{message.text}</span>
					</div>
				</div>
			)}

			{/* If editing, show form on top (edit mode) */}
			{editing && (
				<FormInput onSubmit={handleUpdate} initialData={editing} mode={'edit'} onCancel={() => setEditing(null)} />
			)}

			<Tabel data={data} onEdit={handleEdit} onDelete={handleDelete} loading={loading} />
		</div>
	)
}
