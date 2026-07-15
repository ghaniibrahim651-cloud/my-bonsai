'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { ShoppingBag, Search, Compass, Leaf, ArrowRight, ShieldCheck, Ship, Sparkles, Plus, Minus, Sprout, Scissors, Flower } from 'lucide-react';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // FAQ state
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }
      setProducts(data || []);
    } catch (error) {
      console.error('Error fetching products:', error.message);
    } finally {
      setLoading(false);
    }
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSearch;
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // Asynchronous WhatsApp click tracker & redirect
  const handleWhatsAppClick = async (product) => {
    const formattedPrice = formatPrice(product.price);
    const message = `Halo Admin My Bonsai, saya tertarik berinvestasi pada koleksi *${product.name}*. Apakah produk ini masih tersedia di harga *${formattedPrice}*?`;
    const whatsappUrl = `https://wa.me/6282164662743?text=${encodeURIComponent(message)}`;

    try {
      // Fire-and-forget Supabase tracking insert into whatsapp_clicks table
      await supabase
        .from('whatsapp_clicks')
        .insert([{ 
          product_name: product.name, 
          product_price: product.price 
        }]);
    } catch (error) {
      console.error('Click tracking error caught:', error.message);
    }

    // Force redirection to new tab
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const faqData = [
    {
      question: "Bagaimana proses pengiriman jarak jauh dilakukan secara aman?",
      answer: "Setiap bonsai dikemas menggunakan rangka kayu khusus berstandar ekspor (wooden crate) dengan pengikat ganda. Akar dibungkus dengan lumut spagnum lembap dan media tanam dikunci rapat agar nutrisi tetap terjaga. Pengiriman didukung asuransi penuh untuk menjamin pohon tiba dalam kondisi prima."
    },
    {
      question: "Apakah ada panduan perawatan khusus pasca pembelian?",
      answer: "Tentu. Setiap pembelian disertai lembar panduan perawatan eksklusif (Curation Manual) yang disesuaikan dengan jenis bonsai Anda. Tim ahli botani kami juga menyediakan konsultasi online gratis seumur hidup via WhatsApp untuk membimbing Anda mengenai penyiraman, pemangkasan berkala, dan pemupukan."
    },
    {
      question: "Bagaimana kebijakan jika tanaman mengalami stres akibat perjalanan?",
      answer: "Perjalanan jauh terkadang memicu stres minor (seperti gugur daun sementara). Kami memberikan garansi adaptasi selama 14 hari sejak barang diterima. Jika terjadi kerusakan fatal atau kematian tanaman akibat kelalaian logistik, kami akan melakukan penggantian unit yang setara atau pengembalian dana penuh."
    }
  ];

  return (
    <div className="min-h-screen pb-32">
      {/* Hero Section: Split Glass Layout */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
        {/* Left Side: Bold Typography & Glow CTA */}
        <div className="md:col-span-6 space-y-6 md:space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-extrabold uppercase tracking-widest text-accent-gold shadow-md backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-accent-gold" />
              <span className="text-white">Aesthetic Plants Revolution</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-none">
              Seni Hijau. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-accent-gold text-glow-emerald">
                Vibe Zen Modern.
              </span>
            </h1>
          </div>

          <p className="text-sm text-gray-200/80 font-semibold leading-relaxed max-w-md">
            Membawa keindahan alam ke dalam hunian Anda dengan cara baru. Koleksi bonsai premium terkurasi untuk menghiasi kamar, studio, atau ruang kerja kreatif Anda.
          </p>

          <div>
            <a
              href="#koleksi"
              className="group inline-flex items-center space-x-3 bg-forest-500 text-white tracking-wider text-xs font-black uppercase py-4.5 px-8 rounded-full shadow-lg transition-all duration-300 glow-on-hover hover:bg-accent-gold"
            >
              <span>Temukan Koleksi</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </a>
          </div>
        </div>

        {/* Right Side: Frosted Glass Floating Card */}
        <div className="md:col-span-6 flex justify-center relative">
          <div className="bg-white/5 backdrop-blur-2xl p-5 rounded-[2.5rem] border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] rotate-[-1.5deg] hover:rotate-0 transition-all duration-700 w-full max-w-sm">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-forest-900/60 border border-white/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero-bonsai.png"
                alt="Masterpiece Bonsai"
                className="w-full h-full object-cover select-none"
              />
              <div className="absolute top-4 left-4 bg-forest-950/80 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-wider px-3.5 py-2 rounded-full border border-white/10 shadow-lg">
                Masterpiece
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section (Glass cards) */}
      <section className="max-w-6xl mx-auto px-6 mb-24 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card 1 */}
        <div className="glass-card p-8 rounded-[2rem] space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 text-accent-gold shadow-lg">
            <ShieldCheck className="w-6 h-6 stroke-[1.5]" />
          </div>
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
            Premium Quality
          </h3>
          <p className="text-xs text-gray-300/80 font-medium leading-relaxed">
            Dipilih dan dirawat oleh ahli botani bersertifikat untuk memastikan kualitas struktur dahan, akar, dan kesehatan prima.
          </p>
        </div>

        {/* Card 2 */}
        <div className="glass-card p-8 rounded-[2rem] space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 text-accent-gold shadow-lg">
            <Ship className="w-6 h-6 stroke-[1.5]" />
          </div>
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
            Secure Shipping
          </h3>
          <p className="text-xs text-gray-300/80 font-medium leading-relaxed">
            Kemasan kayu berstandar ekspor khusus tanaman hias. Pengiriman diasuransikan penuh demi keamanan tanaman hingga di tempat Anda.
          </p>
        </div>

        {/* Card 3 */}
        <div className="glass-card p-8 rounded-[2rem] space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 text-accent-gold shadow-lg">
            <Sparkles className="w-6 h-6 stroke-[1.5]" />
          </div>
          <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
            Zen Harmony
          </h3>
          <p className="text-xs text-gray-300/80 font-medium leading-relaxed">
            Setiap pohon dirancang membawa harmoni visual dan kedamaian spiritual, menyelaraskan energi positif ke dalam ruangan Anda.
          </p>
        </div>
      </section>

      {/* Section A: 'The Art of Patience' (Parallax Break) */}
      <section className="relative w-full py-32 mb-24 overflow-hidden bg-cover bg-center bg-fixed" style={{ backgroundImage: `url('/nature-bg.png')` }}>
        <div className="absolute inset-0 bg-black/85 backdrop-blur-sm z-0"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-6">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-accent-gold block text-glow-gold">
            The Art of Patience
          </span>
          <p className="text-2xl md:text-4xl font-extralight tracking-wide leading-relaxed text-gray-100 italic">
            “Seni membesarkan bonsai adalah seni meredam ketergesaan, mendengarkan detak waktu, dan berdialog dengan kesunyian alam.”
          </p>
          <div className="w-16 h-0.5 bg-forest-500 mx-auto mt-8"></div>
        </div>
      </section>

      {/* Filosofi Section */}
      <section id="filosofi" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
          {/* Left Side Text */}
          <div className="md:col-span-7 space-y-6">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-accent-gold block text-glow-gold">
              Warisan Estetika
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
              Filosofi & Dedikasi <br />
              Seni Bonsai Kami
            </h2>
            <div className="space-y-4 text-xs md:text-sm text-gray-200/80 font-medium leading-relaxed max-w-xl">
              <p>
                Bonsai bukanlah sekadar tanaman dalam pot; ia adalah representasi harmoni antara tangan manusia dengan kehendak alam. Melalui metode pembentukan dahan (wiring) dan pemangkasan akar yang terstruktur, kami menjaga nilai estetika pohon tanpa mengabaikan pertumbuhan alaminya.
              </p>
              <p>
                Di My Bonsai, kami mendedikasikan waktu bertahun-tahun untuk setiap spesimen. Dari pemilihan bibit unggul hingga adaptasi media tanam mikro, setiap langkah dirancang agar karya seni hidup ini dapat bertahan lintas generasi sebagai warisan keindahan botani di hunian kontemporer Anda.
              </p>
            </div>
          </div>

          {/* Right Side Overlapping Glass Cards */}
          <div className="md:col-span-5 relative flex justify-center py-8">
            <div className="w-full max-w-xs aspect-[4/5] bg-white/5 backdrop-blur-xl border border-white/10 p-4 pb-12 rounded-[2rem] shadow-2xl relative z-10">
              <div className="w-full h-full bg-forest-900/40 rounded-2xl overflow-hidden border border-white/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/hero-bonsai.png"
                  alt="Philosophy Bonsai View"
                  className="w-full h-full object-cover scale-110 -rotate-3 brightness-[0.9]"
                />
              </div>
              <div className="mt-4 text-center">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-sand-200/40">Estetika Kesabaran</span>
              </div>
            </div>

            {/* Behind Background Card */}
            <div className="absolute top-0 right-4 w-64 aspect-[4/5] bg-forest-100 rounded-[2rem] p-4 pb-12 shadow-2xl rotate-[6deg] -z-10 opacity-90 border border-white/5 hidden sm:block">
              <div className="w-full h-full border border-white/5 rounded-2xl bg-forest-950/20"></div>
              <div className="mt-4 text-center">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-sand-200/20">Tradisi Wabi-Sabi</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="koleksi" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 mb-16 gap-6">
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-accent-gold block text-glow-gold">
              Edisi Terbatas
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white">
              Koleksi Tersedia
            </h2>
          </div>

          {/* Glass Search Bar */}
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-forest-500" />
            </span>
            <input
              type="text"
              placeholder="Cari koleksi bonsai..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full text-xs bg-black/40 border border-white/10 text-white placeholder-gray-400 shadow-md focus:outline-none focus:ring-1 focus:ring-forest-500 focus:border-transparent transition-all duration-300"
            />
          </div>
        </div>

        {/* Dynamic State */}
        {loading ? (
          /* Shimmer Skeleton Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white/5 backdrop-blur-md p-4 pb-10 rounded-[2rem] border border-white/10 shadow-lg animate-pulse"
              >
                <div className="w-full aspect-[4/3] bg-white/10 rounded-2xl mb-4"></div>
                <div className="space-y-3">
                  <div className="h-5 bg-white/10 rounded w-2/3"></div>
                  <div className="h-4 bg-white/10 rounded w-full"></div>
                  <div className="h-5 bg-white/10 rounded w-1/3 pt-2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-lg">
              <Compass className="w-6 h-6 text-forest-500 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
            <h3 className="text-lg font-bold text-white">
              Belum Ada Karya Yang Tersedia
            </h3>
            <p className="text-xs text-gray-300/80 mt-2 max-w-xs font-medium">
              {searchQuery
                ? 'Kami tidak dapat menemukan koleksi yang sesuai dengan pencarian Anda. Silakan coba kata kunci lain.'
                : 'Belum ada produk yang diunggah. Silakan kunjungi panel admin untuk mempublikasikan koleksi baru.'}
            </p>
            {!searchQuery && (
              <a
                href="/admin"
                className="mt-6 px-6 py-3.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-forest-500 text-white shadow-md glow-on-hover hover:bg-accent-gold hover:text-forest-950 transition-all duration-300"
              >
                Unggah Produk
              </a>
            )}
          </div>
        ) : (
          /* Glass Product Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredProducts.map((product) => {
              return (
                <div
                  key={product.id}
                  className="group glass-card p-4 pb-8 rounded-[2rem]"
                >
                  {/* Image Frame */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-forest-950/40 mb-5 border border-white/5">
                    {product.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-sand-200/40">
                        <Leaf className="w-8 h-8 stroke-[1.25] mb-2" />
                        <span className="text-[10px] uppercase tracking-widest font-extrabold">Zen Collection</span>
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="space-y-4 px-1">
                    <div className="space-y-1.5">
                      <h3 className="text-md font-bold text-white group-hover:text-accent-gold transition-colors duration-300 truncate">
                        {product.name}
                      </h3>
                      <p className="text-[11px] text-gray-300/80 font-medium line-clamp-2 leading-relaxed min-h-[32px]">
                        {product.description || 'Karya seni bonsai pilihan dengan karakter visual yang memikat dan nilai estetika yang tinggi.'}
                      </p>
                    </div>

                    <div className="flex justify-between items-end pt-3 border-t border-white/10">
                      <div>
                        <span className="block text-[9px] tracking-widest uppercase text-sand-200/40 font-extrabold mb-0.5">
                          Harga Investasi
                        </span>
                        <span className="text-md font-black text-white text-glow-gold">
                          {formatPrice(product.price)}
                        </span>
                      </div>

                      <button
                        onClick={() => handleWhatsAppClick(product)}
                        className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-forest-500 text-white hover:bg-accent-gold hover:text-forest-950 transition-all duration-300 shadow-md shadow-forest-500/10 glow-on-hover cursor-pointer"
                        title="Beli via WhatsApp"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Beli via WA</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Section B: 'Journey of a Masterpiece' (Care Process) */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-white/10">
        <div className="text-center mb-16 space-y-2">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-accent-gold block text-glow-gold">
            Journey of a Masterpiece
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Proses Kurasi & Perawatan
          </h2>
          <p className="text-xs text-gray-300/60 max-w-md mx-auto font-medium">
            Bagaimana satu spesimen dipandu melewati waktu hingga mencapai puncak harmoni estetika botani.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Card 1 */}
          <div className="glass-card p-8 rounded-[2rem] space-y-6 relative">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 text-accent-gold shadow-lg">
              <Sprout className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div className="space-y-2">
              <span className="text-[10px] font-black text-accent-gold uppercase tracking-wider">Langkah 01</span>
              <h3 className="text-md font-extrabold text-white uppercase tracking-wide">
                Seleksi Bibit Unggul
              </h3>
              <p className="text-xs text-gray-300/80 font-medium leading-relaxed">
                Kami memilih indukan bonsai bernilai sejarah dengan anatomi cabang seimbang, ketebalan akar kokoh (nebari), dan karakter kayu purba yang kuat.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass-card p-8 rounded-[2rem] space-y-6 relative">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 text-accent-gold shadow-lg">
              <Scissors className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div className="space-y-2">
              <span className="text-[10px] font-black text-accent-gold uppercase tracking-wider">Langkah 02</span>
              <h3 className="text-md font-extrabold text-white uppercase tracking-wide">
                Pemangkasan Presisi
              </h3>
              <p className="text-xs text-gray-300/80 font-medium leading-relaxed">
                Menggunakan teknik wiring kawat tembaga dan pemangkasan ranting berkala untuk memahat arah pertumbuhan daun serta menciptakan siluet awan zen yang harmonis.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="glass-card p-8 rounded-[2rem] space-y-6 relative">
            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 text-accent-gold shadow-lg">
              <Flower className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div className="space-y-2">
              <span className="text-[10px] font-black text-accent-gold uppercase tracking-wider">Langkah 03</span>
              <h3 className="text-md font-extrabold text-white uppercase tracking-wide">
                Pematangan Estetika
              </h3>
              <p className="text-xs text-gray-300/80 font-medium leading-relaxed">
                Tanaman disandingkan dengan pot keramik buatan tangan yang disesuaikan secara visual, diikuti pemadatan lumut gambut serta nutrisi mikro hingga siap dipamerkan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="max-w-4xl mx-auto px-6 py-20 border-t border-white/10 scroll-mt-24">
        <div className="text-center mb-16 space-y-2">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-accent-gold block text-glow-gold">
            FAQ & Informasi
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">
            Pertanyaan Umum
          </h2>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqData.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={idx}
                className="bg-black/30 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 shadow-lg"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
                >
                  <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-white group-hover:text-accent-gold transition-colors duration-300">
                    {faq.question}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white transition-all duration-300">
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                    )}
                  </div>
                </button>
                
                <div
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-60 opacity-100 border-t border-white/10' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="p-6 text-xs md:text-sm text-gray-300/80 font-medium leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
