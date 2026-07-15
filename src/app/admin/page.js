'use client';

import { useState, useEffect, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { Plus, Edit2, Trash2, Loader2, ArrowLeft, AlertCircle, CheckCircle2, Image as ImageIcon, Sparkles, Upload, Lock, ShieldAlert } from 'lucide-react';

export default function AdminPage() {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Database & CRUD State
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image_url: '', // Keeps track of existing image URL when editing
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [editingId, setEditingId] = useState(null);
  
  const formRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (isAuthenticated) {
      fetchProducts();
    }
  }, [isAuthenticated]);

  async function fetchProducts() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      showFeedback('error', `Gagal memuat produk: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');

    setTimeout(() => {
      if (password === 'AdminBonsai2026') {
        setIsAuthenticated(true);
        setAuthLoading(false);
      } else {
        setAuthError('Kata sandi yang Anda masukkan salah. Silakan coba kembali.');
        setAuthLoading(false);
      }
    }, 600);
  };

  function showFeedback(type, message) {
    if (type === 'error') {
      setErrorMsg(message);
      setSuccessMsg('');
    } else {
      setSuccessMsg(message);
      setErrorMsg('');
    }
    // Auto scroll to alert
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setSelectedFile(null);
      setImagePreview(null);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      image_url: '',
    });
    setSelectedFile(null);
    setImagePreview(null);
    setEditingId(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      description: product.description || '',
      price: product.price.toString(),
      image_url: product.image_url || '',
    });
    setImagePreview(product.image_url || null);
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    // Scroll form into view
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) {
      showFeedback('error', 'Nama dan Harga produk wajib diisi.');
      return;
    }

    try {
      setSubmitting(true);
      const priceNum = parseFloat(formData.price);
      if (isNaN(priceNum) || priceNum <= 0) {
        showFeedback('error', 'Harga produk harus berupa angka valid.');
        return;
      }

      let finalImageUrl = formData.image_url;

      // Handle File Upload to Supabase Storage if a new file is chosen
      if (selectedFile) {
        const fileExt = selectedFile.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
        const filePath = `${fileName}`;

        // Upload to storage bucket "bonsai_images"
        const { error: uploadError } = await supabase.storage
          .from('bonsai_images')
          .upload(filePath, selectedFile);

        if (uploadError) {
          throw new Error(`Gagal mengunggah gambar ke storage: ${uploadError.message}`);
        }

        // Retrieve public URL
        const { data: publicUrlData } = supabase.storage
          .from('bonsai_images')
          .getPublicUrl(filePath);

        finalImageUrl = publicUrlData.publicUrl;
      }

      const payload = {
        name: formData.name,
        description: formData.description,
        price: priceNum,
        image_url: finalImageUrl,
      };

      if (editingId) {
        // Update product
        const { error } = await supabase
          .from('products')
          .update(payload)
          .eq('id', editingId);

        if (error) throw error;
        showFeedback('success', `Produk "${formData.name}" berhasil diperbarui.`);
      } else {
        // Create new product
        const { error } = await supabase
          .from('products')
          .insert([payload]);

        if (error) throw error;
        showFeedback('success', `Produk "${formData.name}" berhasil ditambahkan.`);
      }

      resetForm();
      fetchProducts();
    } catch (error) {
      showFeedback('error', `Terjadi kesalahan: ${error.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus produk "${name}"?`)) {
      return;
    }

    try {
      setLoading(true);
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

      if (error) throw error;
      showFeedback('success', `Produk "${name}" berhasil dihapus.`);
      fetchProducts();
    } catch (error) {
      showFeedback('error', `Gagal menghapus produk: ${error.message}`);
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  // 1. Beautiful Dark Glass Login Screen Overlay
  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 py-20 relative">
        <div className="max-w-md w-full bg-white/5 backdrop-blur-2xl rounded-[2.5rem] border border-white/10 p-8 md:p-10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-forest-500 mx-auto mb-4 border border-white/10 shadow-lg">
              <Lock className="w-5 h-5 stroke-[1.5]" />
            </div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-forest-500 block mb-2 text-glow-cyan">
              Keamanan Dashboard
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
              Verifikasi Admin
            </h1>
          </div>

          {authError && (
            <div className="mb-6 p-4 rounded-2xl bg-red-950/60 border border-red-500/30 text-red-200 flex items-start space-x-3">
              <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <p className="text-[10px] font-bold leading-relaxed">{authError}</p>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-6">
            <div>
              <label htmlFor="auth-password" className="block text-[10px] font-extrabold uppercase tracking-widest text-sand-200/50 mb-2">
                Kata Sandi Akses
              </label>
              <input
                type="password"
                id="auth-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••••"
                className="w-full px-4 py-3 rounded-2xl text-xs bg-white/5 border border-white/10 text-white placeholder-sand-200/30 focus:outline-none focus:ring-1 focus:ring-forest-500 focus:border-transparent focus:bg-white/10 transition-all duration-300"
              />
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full inline-flex items-center justify-center space-x-2 px-6 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest bg-forest-500 text-forest-950 hover:bg-white transition-all duration-300 disabled:opacity-50 glow-on-hover cursor-pointer font-black"
            >
              {authLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Memverifikasi...</span>
                </>
              ) : (
                <span>Masuk Dashboard</span>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <a
              href="/"
              className="inline-flex items-center space-x-2 text-[10px] font-extrabold uppercase tracking-widest text-sand-200/40 hover:text-white transition-colors duration-300"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Galeri</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  // 2. Dashboards Render with Glassmorphic styles
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Header Admin */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/10 pb-6 mb-12 gap-4">
        <div>
          <div className="flex items-center space-x-2 text-[10px] font-extrabold uppercase tracking-widest text-forest-500 mb-2 text-glow-cyan">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SaaS Admin Curation</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white">
            Katalog Management
          </h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsAuthenticated(false)}
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-red-400 hover:bg-red-950/40 transition-all duration-300 shadow-lg cursor-pointer"
          >
            <span>Keluar</span>
          </button>
          <a
            href="/"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-sand-200 hover:text-white hover:bg-white/10 transition-all duration-300 shadow-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Galeri</span>
          </a>
        </div>
      </div>

      {/* Alert Notifications */}
      {errorMsg && (
        <div className="mb-8 p-4 rounded-2xl bg-red-950/60 border border-red-500/30 text-red-200 flex items-start space-x-3 shadow-lg">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div className="text-xs font-semibold">{errorMsg}</div>
        </div>
      )}

      {successMsg && (
        <div className="mb-8 p-4 rounded-2xl bg-forest-950/60 border border-forest-500/30 text-white flex items-start space-x-3 shadow-lg">
          <CheckCircle2 className="w-5 h-5 text-forest-500 shrink-0 mt-0.5" />
          <div className="text-xs font-semibold">{successMsg}</div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Form Column */}
        <div ref={formRef} className="lg:col-span-5 bg-white/5 backdrop-blur-xl rounded-[2rem] border border-white/10 p-8 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          <h2 className="text-xl font-bold text-white mb-6">
            {editingId ? 'Ubah Informasi Koleksi' : 'Unggah Koleksi Baru'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Input Name */}
            <div>
              <label htmlFor="name" className="block text-[10px] font-extrabold uppercase tracking-widest text-sand-200/50 mb-2">
                Nama Bonsai *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Contoh: Juniperus Shimpaku Twin-Trunk"
                className="w-full px-4 py-3 rounded-2xl text-xs bg-white/5 border border-white/10 text-white placeholder-sand-200/20 focus:outline-none focus:ring-1 focus:ring-forest-500 focus:border-transparent focus:bg-white/10 transition-all duration-300"
              />
            </div>

            {/* Input Price */}
            <div>
              <label htmlFor="price" className="block text-[10px] font-extrabold uppercase tracking-widest text-sand-200/50 mb-2">
                Nilai Investasi (IDR) *
              </label>
              <input
                type="number"
                id="price"
                name="price"
                required
                min="1"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="Contoh: 8500000"
                className="w-full px-4 py-3 rounded-2xl text-xs bg-white/5 border border-white/10 text-white placeholder-sand-200/20 focus:outline-none focus:ring-1 focus:ring-forest-500 focus:border-transparent focus:bg-white/10 transition-all duration-300"
              />
            </div>

            {/* File Input for Images */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-widest text-sand-200/50 mb-2">
                Gambar Bonsai *
              </label>
              
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border border-dashed border-white/10 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors duration-200 relative">
                <div className="space-y-1 text-center">
                  <Upload className="mx-auto h-8 w-8 text-forest-500 stroke-[1.5]" />
                  <div className="flex text-xs text-white font-bold">
                    <label
                      htmlFor="image-file"
                      className="relative cursor-pointer rounded-md font-semibold text-forest-500 hover:underline focus-within:outline-none"
                    >
                      <span>Pilih file gambar</span>
                      <input
                        id="image-file"
                        name="image-file"
                        type="file"
                        ref={fileInputRef}
                        accept="image/*"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                  </div>
                  <p className="text-[10px] text-sand-200/40 font-medium">PNG, JPG, WEBP hingga 5MB</p>
                </div>
              </div>

              {/* Live Preview */}
              {imagePreview && (
                <div className="mt-4 relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-forest-950/80 backdrop-blur-sm border border-white/10 text-white text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-lg">
                    Preview
                  </div>
                </div>
              )}
            </div>

            {/* Input Description */}
            <div>
              <label htmlFor="description" className="block text-[10px] font-extrabold uppercase tracking-widest text-sand-200/50 mb-2">
                Catatan Editorial & Perawatan
              </label>
              <textarea
                id="description"
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Catatan keunikan pohon, estimasi usia, sejarah pemangkasan, dan tata cara penyiraman..."
                className="w-full px-4 py-3 rounded-2xl text-xs bg-white/5 border border-white/10 text-white placeholder-sand-200/20 focus:outline-none focus:ring-1 focus:ring-forest-500 focus:border-transparent focus:bg-white/10 transition-all duration-300 resize-none"
              ></textarea>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-forest-500 hover:bg-white text-forest-950 shadow transition-all duration-300 disabled:opacity-50 glow-on-hover cursor-pointer font-black"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Mengunggah...</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" />
                    <span>{editingId ? 'Simpan Perubahan' : 'Terbitkan Koleksi'}</span>
                  </>
                )}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-transparent border border-white/10 text-sand-200 hover:text-white hover:bg-white/10 transition-all duration-300 cursor-pointer"
                >
                  Batal
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Product List Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white/5 backdrop-blur-xl rounded-[2rem] border border-white/10 p-8 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
            <h2 className="text-xl font-bold text-white mb-6">
              Daftar Galeri Aktif
            </h2>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 text-sand-200/40">
                <Loader2 className="w-8 h-8 animate-spin text-forest-500 mb-4" />
                <p className="text-xs font-semibold">Sinkronisasi database...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-16 border border-dashed border-white/10 rounded-[2rem] bg-white/5">
                <ImageIcon className="w-10 h-10 text-sand-200/20 mx-auto mb-4" />
                <h3 className="text-md font-bold text-white">Belum ada data</h3>
                <p className="text-[11px] text-sand-200/40 mt-1 max-w-xs mx-auto font-medium">
                  Silakan terbitkan koleksi tanaman bonsai Anda melalui formulir unggah.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-white/10 max-h-[680px] overflow-y-auto pr-2">
                {products.map((product) => (
                  <div key={product.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                    {/* Info */}
                    <div className="flex items-center space-x-4 min-w-0">
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-forest-950/40 border border-white/5 flex-shrink-0 flex items-center justify-center">
                        {product.image_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={product.image_url}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="w-5 h-5 text-forest-500" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xs font-bold text-white truncate">
                          {product.name}
                        </h3>
                        <p className="text-[11px] text-sand-200/50 font-bold mt-0.5">
                          {formatPrice(product.price)}
                        </p>
                        {product.description && (
                          <p className="text-[10px] text-sand-200/30 font-medium truncate mt-0.5 max-w-md">
                            {product.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="p-2.5 rounded-full bg-white/5 border border-white/10 text-sand-200 hover:bg-forest-500 hover:text-forest-950 transition-all duration-200"
                        title="Ubah Produk"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id, product.name)}
                        className="p-2.5 rounded-full bg-red-950/60 border border-red-500/20 text-red-400 hover:bg-red-600 hover:text-white transition-all duration-200"
                        title="Hapus Produk"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
