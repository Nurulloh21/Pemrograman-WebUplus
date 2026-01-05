import { useState, useEffect } from 'react';

export default function FormInput({ onSubmit, initialData, mode, onCancel }) {
  const [formData, setFormData] = useState({
    npm: '',
    nama: '',
    kelas: '',
    foto: null
  });
  const [previewImage, setPreviewImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [removePhoto, setRemovePhoto] = useState(false);

  // Update form when initialData changes (for edit mode)
  useEffect(() => {
    if (initialData && mode === 'edit') {
      setFormData({
        npm: initialData.npm || '',
        nama: initialData.nama || '',
        kelas: initialData.kelas || '',
        foto: null
      });
      
      // Set preview image if exists
      if (initialData.foto) {
        setPreviewImage(`/uploads/${initialData.foto}`);
        setRemovePhoto(false);
      }
    } else {
      resetForm();
    }
  }, [initialData, mode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        alert('Hanya file JPG, JPEG, PNG, dan GIF yang diizinkan');
        e.target.value = '';
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Ukuran file maksimal 5MB');
        e.target.value = '';
        return;
      }

      setFormData(prev => ({
        ...prev,
        foto: file
      }));
      setRemovePhoto(false);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // include removePhoto flag so parent can send an instruction to backend
      await onSubmit({ ...formData, removePhoto });
      resetForm();
    } catch (error) {
      console.error('Submit error:', error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      npm: '',
      nama: '',
      kelas: '',
      foto: null
    });
    setPreviewImage(null);
    setRemovePhoto(false);
    
    // Reset file input
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) fileInput.value = '';
  };

  const handleCancelClick = () => {
    resetForm();
    if (onCancel) onCancel();
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
        {mode === 'edit' ? '✏️ Edit Data Mahasiswa' : '➕ Tambah Data Mahasiswa'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            NPM <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="npm"
            value={formData.npm}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            placeholder="Contoh: 2021001"
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nama Lengkap <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            placeholder="Masukkan nama lengkap"
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Kelas <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="kelas"
            value={formData.kelas}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            placeholder="Contoh: TI-3A"
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Foto Mahasiswa <span className="text-gray-500 font-normal">(Optional)</span>
          </label>
          <input
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/gif"
            onChange={handleFileChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            disabled={loading}
          />
          <p className="text-xs text-gray-500 mt-2">
            📎 Format: JPG, JPEG, PNG, GIF • Maksimal 5MB
          </p>

          {previewImage && (
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Preview:</p>
              <div className="relative inline-block">
                <img
                  src={previewImage}
                  alt="Preview"
                  className="w-40 h-40 object-cover rounded-lg border-2 border-gray-300 shadow-md"
                />
                <button
                  type="button"
                  onClick={() => {
                    setPreviewImage(null);
                    setFormData(prev => ({ ...prev, foto: null }));
                    const fileInput = document.querySelector('input[type="file"]');
                    if (fileInput) fileInput.value = '';
                    setRemovePhoto(true);
                  }}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-7 h-7 flex items-center justify-center hover:bg-red-600 transition shadow-lg"
                  title="Hapus preview"
                >
                  ✕
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 text-white py-3 cursor-pointer px-6 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition font-semibold shadow-md hover:shadow-lg"
          >
            {loading ? '⏳ Processing...' : (mode === 'edit' ? '💾 Update Data' : '➕ Tambah Data')}
          </button>

          {mode === 'edit' && (
            <button
              type="button"
              onClick={handleCancelClick}
              disabled={loading}
              className="px-8 py-3 bg-gray-500 text-white rounded-lg cursor-pointer hover:bg-gray-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition font-semibold shadow-md hover:shadow-lg"
            >
              ✖ Batal
            </button>
          )}
        </div>
      </form>
    </div>
  );
}