import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Tabel({ data, onEdit, onDelete, loading }) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [animate, setAnimate] = useState(false);

  const openConfirm = (mhs) => {
    setSelected(mhs);
    setConfirmOpen(true);
    // trigger animation on next tick
    requestAnimationFrame(() => setAnimate(true));
  };

  const navigate = useNavigate();

  const closeConfirm = () => {
    setAnimate(false);
    // wait for transition to finish before unmount
    setTimeout(() => {
      setSelected(null);
      setConfirmOpen(false);
    }, 200);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header Table */}
      <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700">
        <h2 className="text-2xl font-bold text-white flex items-center">
          📋 Daftar Mahasiswa
        </h2>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b-2 border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                No
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Foto
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                NPM
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Nama
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Kelas
              </th>
              <th className="px-6 py-4 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-3"></div>
                    <p className="text-gray-600">Memuat data...</p>
                  </div>
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center justify-center text-gray-400">
                    <svg className="w-20 h-20 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                    <p className="text-lg font-semibold mb-1">Belum ada data mahasiswa</p>
                    <p className="text-sm">Tambahkan data baru menggunakan form di atas</p>
                  </div>
                </td>
              </tr>
            ) : (
              data.map((mhs, index) => (
                <tr key={mhs.id} className="hover:bg-blue-50 transition-colors cursor-pointer" onClick={() => navigate(`/tampilkan/${mhs.id}`)}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    {index + 1}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {mhs.foto ? (
                      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-200 shadow-sm">
                        <img
                          src={`/uploads/${mhs.foto}`}
                          alt={mhs.nama}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIGZpbGw9IiNFNUU3RUIiLz48cGF0aCBkPSJNMzIgMzZDMzUuMzEzNyAzNiAzOCAzMy4zMTM3IDM4IDMwQzM4IDI2LjY4NjMgMzUuMzEzNyAyNCAzMiAyNEMyOC42ODYzIDI0IDI2IDI2LjY4NjMgMjYgMzBDMjYgMzMuMzEzNyAyOC42ODYzIDM2IDMyIDM2WiIgZmlsbD0iIzlDQTNCMCIvPjxwYXRoIGQ9Ik0zMiAzOEMzNi40MTgzIDM4IDQwIDQxLjU4MTcgNDAgNDZIMjRDMjQgNDEuNTgxNyAyNy41ODE3IDM4IDMyIDM4WiIgZmlsbD0iIzlDQTNCMCIvPjwvc3ZnPg==';
                          }}
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center border-2 border-gray-200 shadow-sm">
                        <svg className="w-9 h-9 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-bold text-gray-900">{mhs.npm}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">{mhs.nama}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                      {mhs.kelas}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); onEdit(mhs); }}
                        className="inline-flex items-center px-4 py-2 cursor-pointer bg-yellow-500 text-white text-sm font-semibold rounded-lg hover:bg-yellow-600 transition shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={loading}
                        title="Edit data mahasiswa"
                      >
                        <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); openConfirm(mhs); }}
                        className="inline-flex items-center px-4 py-2 cursor-pointer bg-red-500 text-white text-sm font-semibold rounded-lg hover:bg-red-600 transition shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={loading}
                        title="Hapus data mahasiswa"
                      >
                        <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

        {/* Modal Konfirmasi Hapus */}
        {confirmOpen && selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
              className={`fixed inset-0 bg-black transition-opacity duration-200 ${animate ? 'bg-opacity-50' : 'bg-opacity-0'}`}
              onClick={closeConfirm}
            />
            <div className={`bg-white rounded-lg shadow-lg z-10 w-11/12 max-w-md mx-4 transform transition-all duration-200 ${animate ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'}`}>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900">Konfirmasi Hapus</h3>
                <p className="mt-2 text-sm text-gray-600">Apakah Anda yakin ingin menghapus <span className="font-medium">{selected.nama}</span> (NPM: {selected.npm})?</p>
                <div className="mt-4 flex justify-end gap-3">
                  <button
                    onClick={closeConfirm}
                    className="px-4 py-2 bg-gray-200 cursor-pointer text-gray-700 rounded-lg hover:bg-gray-300"
                    disabled={loading}
                  >
                    Batal
                  </button>
                  <button
                    onClick={() => { onDelete(selected.id, true); closeConfirm(); }}
                    className="px-4 py-2 bg-red-600 cursor-pointer text-white rounded-lg hover:bg-red-700"
                    disabled={loading}
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      {/* Footer - Total Data */}
      {data.length > 0 && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-700">
              📊 Total: <span className="font-bold text-blue-600">{data.length}</span> mahasiswa terdaftar
            </p>
            <p className="text-xs text-gray-500">
              Data diperbarui secara otomatis
            </p>
          </div>
        </div>
      )}
    </div>
  );
}