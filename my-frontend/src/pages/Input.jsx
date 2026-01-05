import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FormInput from '../components/FormInput.jsx'

const API_URL = 'http://localhost/PWEB/Be'

export default function InputPage() {
	const navigate = useNavigate()
	const [message, setMessage] = useState({ type: '', text: '' })

	const showMessage = (type, text) => {
		setMessage({ type, text })
		setTimeout(() => setMessage({ type: '', text: '' }), 3000)
	}

	const handleAdd = async (formData) => {
		const formDataToSend = new FormData()
		formDataToSend.append('npm', formData.npm)
		formDataToSend.append('nama', formData.nama)
		formDataToSend.append('kelas', formData.kelas)
		if (formData.foto) formDataToSend.append('foto', formData.foto)

		try {
			const res = await fetch(`${API_URL}/create.php`, {
				method: 'POST',
				body: formDataToSend,
			})
			const result = await res.json()
			if (result.success) {
				showMessage('success', 'Data berhasil ditambahkan!')
				// after adding, navigate to tampilkan page
				setTimeout(() => navigate('/tampilkan'), 700)
			} else {
				showMessage('error', result.message || 'Gagal menambahkan data')
			}
		} catch (err) {
			console.error('Error adding:', err)
			showMessage('error', 'Terjadi kesalahan saat menambahkan data')
		}
	}

	return (
		<div className="container mx-auto px-4 py-8">
			<h2 className="text-2xl font-bold mb-6">➕ Halaman Input Mahasiswa</h2>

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

			<FormInput onSubmit={handleAdd} mode={"add"} />
		</div>
	)
}
