import { Routes, Route, Link } from 'react-router-dom'
import MainLayout from "./Layout/MainLayout.jsx";
import InputPage from "./pages/Input.jsx";
import TampilkanPage from "./pages/Tampilkan.jsx";
import DetailPage from "./pages/Detail.jsx";

function Home() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-4xl font-bold mb-4">🎓 Sistem Manajemen Data Mahasiswa</h1>
      <p className="text-gray-600 mb-8">Pilih aksi untuk memanajemen data mahasiswa.</p>

      <div className="flex justify-center gap-4">
        <Link to="/input" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">➕ Tambah Mahasiswa</Link>
        <Link to="/tampilkan" className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700">📋 Tampilkan Daftar</Link>
      </div>
    </div>
  )
}

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/input" element={<InputPage />} />
        <Route path="/tampilkan" element={<TampilkanPage />} />
        <Route path="/tampilkan/:id" element={<DetailPage />} />
      </Routes>
    </MainLayout>
  )
}

export default App;