"use client";

import { useRef, useState } from "react";

// Skala keseluruhan section (1 = ukuran semula). Naikkan untuk memperbesar semuanya.
const SKALA = 1.2;
const px = (n) => `${Math.round(n * SKALA * 100) / 100}px`;

// Jarak antar kartu sebelum diskalakan (dipakai di CSS dan saat menggeser)
const JARAK = 32;

// Isi program: teks sama persis seperti sebelumnya
const programs = [
  {
    nomor: "Tim Siaran 1",
    logo: "/logo-program-32/logo-tim1.png",
    judul: "KeSSemSem: Kisah Emosi Seputar SukaSukaan",
    isi: "Mengupas problematika perasaan mahasiswa dalam kisah romansa dan mengajak audiens untuk menginvestigasinya secara objektif.",
  },
  {
    nomor: "Tim Siaran 2",
    logo: "/logo-program-32/logo-tim2.png",
    judul: "PAP: Perasaan Aku, Perasaan Kamu",
    isi: "membahas perbedaan kisah percintaan zaman dulu dan sekarang, mulai dari bagaimana cara ber-PDKT, mengungkapkan perasaan, hingga masa dating",
  },
  {
    nomor: "Tim Siaran 3",
    logo: "/logo-program-32/logo-tim3.png",
    judul: "Spill the ITeaB",
    isi: "Membahas mengenai hal-hal yang belum diketahui kebenarannya selama berkuliahi di ITB",
  },
  {
    nomor: "Tim Siaran 4",
    logo: "/logo-program-32/logo-tim4.png",
    judul: "SKS! Suka, Kaget, Susah",
    isi: "Mengangkat kisah mahasiswa & alumni ITB yang IPK-nya pas-pasan, tapi hidupnya tetap jalan bahkan sukses.",
  },
  {
    nomor: "Tim Siaran 5",
    logo: "/logo-program-32/logo-tim5.png",
    judul: "BEATS! (BEhind the hiTS)",
    isi: "Membahas perjalanan sebuah lagu dan kilas dibalik lagu lagu Viral, mulai dari produksi, aransemen hingga pesan tersirat yang dibawakan",
  },
  {
    nomor: "Tim Siaran 6",
    logo: "/logo-program-32/logo-tim6.png",
    judul: "Lalu: Lain Waktu Lain Lagu",
    isi: "Program siaran yang membahas tren musik dari berbagai dekade yang bertujuan untuk mengajak pendengar bernostalgia dan melihat kembali tren musik yang hits pada masanya",
  },
  {
    nomor: "Tim Siaran 7",
    logo: "/logo-program-32/logo-tim7.png",
    judul: "MANTRA: Misteri Antar Tradisi",
    isi: "Mengulik berbagai tradisi, budaya dan adat istiadat di Nusantara, khususnya mengenai kepercayaan, benda pusaka, hingga kebiasaan adat yang masih menjadi misteri. Setiap episode/siaran membahas tradisi unik dari daerah tertentu, mulai dari latar belakang, pelaksanaan hingga kepercayaan yang masih dipegang.",
  },
  {
    nomor: "Tim Siaran 8",
    logo: "/logo-program-32/logo-tim8.png",
    judul: "Malam! Mereka Ada Dalam Kelam",
    isi: "Program siaran yang membahas kisah-kisah horror nyata dari zaman dulu (sebelum era digital yang masif) yang dapat berupa cerita horor rakyat, pengalaman nyata seseorang, dan lainnya",
  },
  {
    nomor: "Tim Siaran 9",
    logo: "/logo-program-32/logo-tim9.png",
    judul: "Investig8",
    isi: "Membahas kasus kriminal kisah nyata dengan 8 fakta menarik dari kasus tersebut",
  },
  {
    nomor: "Tim Siaran 10",
    logo: "/logo-program-32/logo-tim10.png",
    judul: "CASE : Criminal Archive's & Secret Evidence's",
    isi: "Membahas kasus-kasus kriminal dengan pelaku wanita sekaligus membahas faktor psikologis didalamnya.",
  },
];

export default function OurPrograms() {
  // trackRef dipakai untuk menggeser deretan kartu
  const trackRef = useRef(null);
  // aktif = nomor kartu yang sedang disorot (hover atau diketuk)
  const [aktif, setAktif] = useState(null);
  // bisaKiri / bisaKanan = apakah masih ada kartu di sisi itu
  const [bisaKiri, setBisaKiri] = useState(false);
  const [bisaKanan, setBisaKanan] = useState(true);

  // Cek posisi geser supaya tombol panah nonaktif di ujung
  function cekUjung() {
    const el = trackRef.current;
    if (!el) return;
    setBisaKiri(el.scrollLeft > 5);
    setBisaKanan(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
  }

  // Satu klik panah = geser tepat satu kartu
  function geser(arah) {
    const el = trackRef.current;
    const lebarKartu = el.firstElementChild.offsetWidth;
    el.scrollBy({ left: arah * (lebarKartu + JARAK * SKALA), behavior: "smooth" });
  }

  return (
    <section id="programs-list" className="ourprog-section">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@600;700&family=Instrument+Serif&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap");

        .ourprog-section {
          /* Jarak awal dari sisi kiri: slider dan judul mulai agak ke tengah */
          --ourprog-inset: clamp(20px, 8%, 280px);
          font-family: "Plus Jakarta Sans", system-ui, sans-serif;
          background: transparent;
          padding: ${px(24)} 0;
          scroll-margin-top: ${px(80)};
        }

        @media (max-width: 640px) {
          .ourprog-section {
            --ourprog-inset: 20px;
          }
        }

        .ourprog-header {
          padding: 0 var(--ourprog-inset);
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: ${px(16)};
          margin-bottom: ${px(8)};
        }

        .ourprog-subjudul {
          font-weight: bold;
          font-size: ${px(14)};
          letter-spacing: ${px(3)};
          color: #111111;
          margin: 0;
        }

        /* Judul utama: font serif ramping dengan warna gradasi merah-oranye */
        .ourprog-judul-utama {
          font-family: "Instrument Serif", Georgia, "Times New Roman", serif;
          font-size: ${px(56)};
          font-weight: 400;
          line-height: 1.1;
          margin: ${px(8)} 0 0 0;
          color: #111111;
        }

        .ourprog-tombol-area {
          display: flex;
          gap: ${px(12)};
        }

        .ourprog-tombol {
          width: ${px(44)};
          height: ${px(44)};
          border: 2px solid #e8562a;
          border-radius: 50%;
          background: #ffffff;
          color: #000000;
          font-size: ${px(22)};
          font-weight: bold;
          line-height: 1;
          transition: all 0.3s;
        }

        .ourprog-tombol:hover:not(:disabled) {
          background: #e8562a;
          color: white;
        }

        .ourprog-tombol:disabled {
          opacity: 0.35;
        }

        .ourprog-daftar {
          display: flex;
          gap: ${px(JARAK)};
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scroll-behavior: smooth;
          scroll-padding-left: var(--ourprog-inset);
          padding: ${px(24)} ${px(4)} ${px(32)} var(--ourprog-inset);
          scrollbar-width: none;
        }

        .ourprog-daftar::-webkit-scrollbar {
          display: none;
        }

        .ourprog-kotak {
          position: relative;
          flex-shrink: 0;
          scroll-snap-align: start;
          box-sizing: border-box;
          width: min(${px(400)}, 85vw);
          height: ${px(280)};
          padding: ${px(24)};
          display: flex;
          flex-direction: column;
          justify-content: center;
          overflow: hidden;
          background: linear-gradient(180deg, #fdf7e4, #f4e5a2);
          border: 1px solid #eae4d6;
          border-radius: ${px(16)};
          text-align: center;
          box-shadow: 0 ${px(4)} ${px(12)} rgba(0, 0, 0, 0.08);
          transition: all 0.3s;
          cursor: pointer;
        }

        .ourprog-kotak.aktif {
          transform: translateY(${px(-8)});
          box-shadow: 0 ${px(12)} ${px(24)} rgba(0, 0, 0, 0.2);
        }

        .ourprog-nomor {
          font-weight: 600;
          font-size: ${px(13)};
          color: #6b6459;
          margin: 0 0 ${px(10)} 0;
        }

        .ourprog-logo {
          width: 100%;
          max-width: ${px(180)};
          height: ${px(100)};
          margin: 0 auto ${px(12)};
          object-fit: contain;
        }

        /* Judul program: sans tebal berwarna merah tua, dengan garis kecil di bawahnya */
        .ourprog-kotak h2 {
          margin: 0;
          font-family: "DM Sans", system-ui, sans-serif;
          font-size: ${px(22)};
          font-weight: 700;
          line-height: 1.3;
          color: #a50d0d;
        }

        .ourprog-kotak p {
          font-family: Arial, Helvetica, sans-serif;
          margin: 0;
          line-height: 1.6;
          font-family: var(--font-plus-jakarta-sans), sans-serif;
        }

        /* Pop-up: panel oranye-merah menutupi kartu saat disorot */
        .ourprog-popup {
          position: absolute;
          inset: 0;
          box-sizing: border-box;
          padding: ${px(24)};
          display: flex;
          flex-direction: column;
          justify-content: center;
          overflow-y: auto;
          background: linear-gradient(135deg, #d4431b, #a52b0d);
          color: white;
          text-align: left;
          opacity: 0;
          transform: translateY(${px(16)});
          pointer-events: none;
          transition: all 0.3s;
        }

        .ourprog-kotak.aktif .ourprog-popup {
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }

        .ourprog-popup .ourprog-popup-label {
          font-family: "Plus Jakarta Sans", system-ui, sans-serif;
          font-size: ${px(12)};
          font-weight: 800;
          letter-spacing: ${px(2.5)};
          color: #ffe9b8;
          margin: 0 0 ${px(10)} 0;
        }

        .ourprog-popup p {
          font-family: "Plus Jakarta Sans", system-ui, sans-serif;
          font-size: ${px(14.5)};
          font-weight: 500;
          line-height: 1.7;
        }
      `}</style>

      <div className="ourprog-header">
        <div>
          <p className="ourprog-subjudul">PROGRAM SIARAN</p>
          <h1 className="ourprog-judul-utama">Our Programs</h1>
        </div>
        <div className="ourprog-tombol-area">
          <button
            type="button"
            className="ourprog-tombol"
            aria-label="Sebelumnya"
            disabled={!bisaKiri}
            onClick={() => geser(-1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="ourprog-tombol"
            aria-label="Berikutnya"
            disabled={!bisaKanan}
            onClick={() => geser(1)}
          >
            ›
          </button>
        </div>
      </div>

      <div className="ourprog-daftar" ref={trackRef} onScroll={cekUjung}>
        {programs.map((p, i) => (
          <div
            key={p.nomor}
            className={"ourprog-kotak" + (aktif === i ? " aktif" : "")}
            onMouseEnter={() => setAktif(i)}
            onMouseLeave={() => setAktif(null)}
            onClick={() => setAktif(aktif === i ? null : i)}
          >
            <img
              className="ourprog-logo"
              src={p.logo}
              alt={`${p.judul} logo`}
              loading="lazy"
            />
            <p className="ourprog-nomor">{p.nomor}</p>
            <h2>{p.judul}</h2>

            <div className="ourprog-popup">
              <p className="ourprog-popup-label">TENTANG PROGRAM</p>
              <p>{p.isi}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
