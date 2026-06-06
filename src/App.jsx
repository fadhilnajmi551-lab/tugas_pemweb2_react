import { useState } from "react";
import "./App.css";

//BIODATA
const PROFIL_USER = {
  namaLengkap: "Fadhil Najmi Syafarian",
  status: "Mahasiswa Jurusan Teknik Informatika",
  tanggalLahir: "2005-03-14", 
};

//ZODIAK 
const dapatkanInformasiZodiak = (tanggalStr) => {
  const tgl = new Date(tanggalStr);
  const bulan = tgl.getMonth() + 1;
  const hari = tgl.getDate();

  const dataZodiak = [
    { nama: "Capricorn", batas: [12, 22, 1, 19], sifat: "Disiplin, bertanggung jawab, dan mandiri." },
    { nama: "Aquarius", batas: [1, 20, 2, 18], sifat: "Progresif, cerdas, dan penuh ide orisinal." },
    { nama: "Pisces", batas: [2, 19, 3, 20], sifat: "Penuh empati, berjiwa seni, dan penyayang." },
    { nama: "Aries", batas: [3, 21, 4, 19], sifat: "Berani, kompetitif, dan penuh semangat." },
    { nama: "Taurus", batas: [4, 20, 5, 20], sifat: "Setia, handal, dan pekerja keras." },
    { nama: "Gemini", batas: [5, 21, 6, 20], sifat: "Adaptif, komunikatif, dan cepat belajar." },
    { nama: "Cancer", batas: [6, 21, 7, 22], sifat: "Sentimental, setia, dan protektif." },
    { nama: "Leo", batas: [7, 23, 8, 22], sifat: "Percaya diri, murah hati, dan berjiwa pemimpin." },
    { nama: "Virgo", batas: [8, 23, 9, 22], sifat: "Praktis, analitis, dan sangat teliti." },
    { nama: "Libra", batas: [9, 23, 10, 22], sifat: "Diplomatis, adil, dan menyukai harmoni." },
    { nama: "Scorpio", batas: [10, 23, 11, 21], sifat: "Bertekad kuat, fokus, dan penuh misteri." },
    { nama: "Sagittarius", batas: [11, 22, 12, 21], sifat: "Optimis, suka kebebasan, dan humoris." }
  ];

  const hasil = dataZodiak.find(({ batas }) => {
    const [b1, h1, b2, h2] = batas;
    return (bulan === b1 && hari >= h1) || (bulan === b2 && hari <= h2);
  });

  return hasil || { nama: "Pisces", sifat: "Penuh empati, berjiwa seni, dan penyayang." };
};

export default function App() {
  const [koleksiFilm] = useState([
    {
      judul: "Jurassic World Rebirth",
      rilis: "2025",
      kategori: "Sci-Fi / Action",
      skor: "5.8 IMDb",
      tautanPoster: "https://dkfhw9rzsr80z.cloudfront.net/NBC-ID-001-A1080/artworks/posters/NBC-ID-001-A1080-P1200.webp?hash=1752730680120",
    },
    {
      judul: "Godzilla x Kong: The New Empire",
      rilis: "2024",
      kategori: "Sci-Fi / Action",
      skor: "6.0 IMDb",
      tautanPoster: "https://dkfhw9rzsr80z.cloudfront.net/WBT-ID-002-A1008/artworks/posters/WBT-ID-002-A1008-P1200.jpg?hash=1718333337266",
    },
    {
      judul: "Kraken",
      rilis: "2026",
      kategori: "Action / Drama",
      skor: "5.0 IMDb",
      tautanPoster: "https://pophorror.com/wp-content/uploads/2026/05/kraken1-scaled-e1779979017843-660x330.jpg",
    },
    {
      judul: "The Meg",
      rilis: "2018",
      kategori: "Sci-Fi / Action",
      skor: "5.7 IMDb",
      tautanPoster: "https://dkfhw9rzsr80z.cloudfront.net/WAR-IN-001-A1017/artworks/posters/WAR-IN-001-A1017-P1200.jpg",
    },
    {
      judul: "The Lion King",
      rilis: "2019",
      kategori: "Drama / Adventure",
      skor: "6.8 IMDb",
      tautanPoster: "https://smarteen.co.id/wp-content/uploads/2020/09/Film-The-Lion-King.jpg",
    },
  ]);

  const infoZodiak = dapatkanInformasiZodiak(PROFIL_USER.tanggalLahir);

  const aksiTampilkanKarakter = () => {
    alert(`Halo, Saya ${PROFIL_USER.namaLengkap}.\nZodiak saya adalah ${infoZodiak.nama}.\n\nKarakter: "${infoZodiak.sifat}"`);
  };

  const konversiKeTeksTanggal = (str) => {
    return new Date(str).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="container-utama">
      {/* BENTO BOX LAYOUT UNTUK BIODATA */}
      <header className="bento-wrapper">
        {/* Box 1: Avatar Inisial */}
        <div className="bento-item bento-avatar">
          <div className="inisial-nama">FNS</div>
        </div>
        
        {/* Box 2: Info Utama Nama & Status */}
        <div className="bento-item bento-utama">
          <span className="badge-premium">Tugas Basic Project React Menggunakan Vite</span>
          <h1 className="nama-user">{PROFIL_USER.namaLengkap}</h1>
          <p className="sub-status">{PROFIL_USER.status}</p>
        </div>

        {/* Box 3: Detail Tanggal Lahir */}
        <div className="bento-item bento-detail">
          <small className="label-bento">Tanggal Lahir</small>
          <p className="isi-bento">{konversiKeTeksTanggal(PROFIL_USER.tanggalLahir)}</p>
        </div>

        {/* Box 4: Detail Zodiak */}
        <div className="bento-item bento-detail">
          <small className="label-bento">Zodiak</small>
          <p className="isi-bento">{infoZodiak.nama}</p>
        </div>

        {/* Box 5: Tombol Interaktif */}
        <div className="bento-item bento-tombol">
          <button className="tombol-zodiak" onClick={aksiTampilkanKarakter}>
            <span>Pelajari Karakter Zodiak</span>
            <span className="panah-tombol">→</span>
          </button>
        </div>
      </header>

      {/* GARIS PEMBATAS TIPIS */}
      <div className="garis-pembatas"></div>

      {/* GALERI FILM FAVORIT */}
      <main className="blok-galeri">
        <div className="judul-halaman">
          <h2>Daftar Film</h2>
          <p className="sub-judul-halaman">Film Fiksi Ilmiah Terbaik Menurut Saya</p>
        </div>

        <div className="grid-sinema">
          {koleksiFilm.map((item, indeks) => (
            <article className="kartu-sinema" key={indeks}>
              <div className="wadah-gambar">
                <img 
                  src={item.tautanPoster} 
                  alt={item.judul} 
                  className="gambar-poster"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="fallback-gambar-absen">🎬</div>
                <span className="label-skor">★ {item.skor}</span>
              </div>
              <div className="detail-sinema">
                <h3>{item.judul}</h3>
                <p>{item.kategori} &bull; {item.rilis}</p>
              </div>
            </article>
          ))}
        </div>
      </main>

      <footer className="kaki-halaman">
        <p> Dibuat Oleh Fadhil Najmi Syafarian &copy; {new Date().getFullYear()} — Pemrograman Web II</p>
      </footer>
    </div>
  );
}