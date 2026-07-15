import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL('https://my-bonsai.vercel.app'),
  title: "My Bonsai | Premium Zen Collection",
  description: "Membawa keheningan spiritual dan kemewahan estetika botani ke dalam hunian Anda melalui kurasi tanaman bonsai premium bernilai investasi tinggi.",
  keywords: "bonsai, zen, premium plants, moody botanical, luxury dark theme, investasi bonsai",
  openGraph: {
    title: "My Bonsai | Premium Zen Collection",
    description: "Membawa keheningan spiritual dan kemewahan estetika botani ke dalam hunian Anda melalui kurasi tanaman bonsai premium bernilai investasi tinggi.",
    url: "https://my-bonsai.vercel.app",
    siteName: "My Bonsai",
    images: [
      {
        url: "/hero-bonsai.png",
        width: 800,
        height: 600,
        alt: "My Bonsai Collection Preview",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "My Bonsai | Premium Zen Collection",
    description: "Membawa keheningan spiritual dan kemewahan estetika botani ke dalam hunian Anda melalui kurasi tanaman bonsai premium bernilai investasi tinggi.",
    images: ["/hero-bonsai.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-white selection:bg-forest-500 selection:text-white relative">
        {/* Dynamic ambient blobs for glass background feeling */}
        <div className="ambient-blob-1"></div>
        <div className="ambient-blob-2"></div>

        <header className="sticky top-0 z-50 glass-nav">
          <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
            <a href="/" className="flex items-center space-x-3 group">
              <span className="text-lg font-black uppercase tracking-wider text-white hover:text-accent-gold transition-colors duration-300">
                My Bonsai
              </span>
              <div className="w-1.5 h-1.5 rounded-full bg-forest-500 animate-ping"></div>
            </a>
            
            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
              <a
                href="/"
                className="text-xs font-bold uppercase tracking-wider text-white/70 hover:text-white hover:bg-white/5 px-3.5 py-2 rounded-full transition-all duration-300 relative group"
                id="nav-beranda"
              >
                <span>Beranda</span>
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-forest-500 group-hover:w-1/2 transition-all duration-300"></span>
              </a>
              <a
                href="/#koleksi"
                className="text-xs font-bold uppercase tracking-wider text-white/70 hover:text-white hover:bg-white/5 px-3.5 py-2 rounded-full transition-all duration-300 relative group"
                id="nav-koleksi"
              >
                <span>Koleksi</span>
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-forest-500 group-hover:w-1/2 transition-all duration-300"></span>
              </a>
              <a
                href="/#filosofi"
                className="text-xs font-bold uppercase tracking-wider text-white/70 hover:text-white hover:bg-white/5 px-3.5 py-2 rounded-full transition-all duration-300 relative group"
                id="nav-filosofi"
              >
                <span>Filosofi</span>
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-forest-500 group-hover:w-1/2 transition-all duration-300"></span>
              </a>
              <a
                href="/#faq"
                className="text-xs font-bold uppercase tracking-wider text-white/70 hover:text-white hover:bg-white/5 px-3.5 py-2 rounded-full transition-all duration-300 relative group"
                id="nav-faq"
              >
                <span>FAQ</span>
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-forest-500 group-hover:w-1/2 transition-all duration-300"></span>
              </a>
              <a
                href="/admin"
                className="text-xs font-bold uppercase tracking-wider text-white/70 hover:text-white hover:bg-white/5 px-3.5 py-2 rounded-full transition-all duration-300 relative group"
                id="nav-admin"
              >
                <span>Dashboard</span>
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-forest-500 group-hover:w-1/2 transition-all duration-300"></span>
              </a>
            </nav>

            <a
              href="https://wa.me/6282164662743"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wide bg-forest-500 text-white hover:bg-accent-gold hover:text-forest-950 transition-all duration-300 shadow-md shadow-forest-500/20 glow-on-hover"
            >
              Konsultasi
            </a>
          </div>
        </header>

        <main className="flex-grow">{children}</main>

        <footer className="bg-black/40 backdrop-blur-md text-white/70 border-t border-white/5 py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start justify-between">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <span className="text-md font-black tracking-wider uppercase text-white">My Bonsai</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-forest-500"></div>
                </div>
                <p className="text-xs text-white/40 max-w-sm leading-relaxed font-medium">
                  Membawa keheningan spiritual dan kemewahan estetika botani ke dalam hunian Anda melalui kurasi tanaman bonsai premium bernilai investasi tinggi.
                </p>
              </div>
              <div className="flex flex-col md:items-end space-y-4">
                <span className="text-[10px] tracking-wider uppercase font-extrabold text-forest-500">
                  Layanan Pelanggan
                </span>
                <a
                  href="https://wa.me/6282164662743"
                  className="text-lg font-bold text-white hover:text-forest-500 transition-colors duration-300"
                >
                  +62 821-6466-2743
                </a>
                <p className="text-[10px] text-white/20 tracking-wider">
                  &copy; {new Date().getFullYear()} My Bonsai. Moody Botanical Curation.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
