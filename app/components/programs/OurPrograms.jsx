export default function OurPrograms() {
  return (
    <section className="program-section">
      <style>{`
        .program-section {
          padding: 24px;
          margin: 0px 0px 0px 76px;
        }

        .program-header {
          margin-bottom: 24px;
        }

        .program-subjudul {
          font-weight: 500;
          font-size: 22px;
          margin: 0;
        }

        .program-judul-utama {
          font-size: 3.5rem;
          font-family: var(--font-instrument-serif), serif;
          font-weight: 500;
          margin: 8px 0 0 0;
        }

        .program-tombol-area {
          margin-top: 12px;
        }

        .program-tombol {
          padding: 8px 16px;
          margin-right: 8px;
          border: 2px solid #e8562a;
          border-radius: 12px;
          background: #ffffff;
          color: #000000;
          font-weight: bold;
          transition: all 0.3s;
        }

        .program-tombol:hover {
          background: #e8562a;
          color: white;
        }

        .program-daftar {
          display: flex;
          gap: 16px;
          overflow-x: auto;
          height: 280px;
          padding; 20px;
          align-content: center;
          justify-content: flex-start;
          align-items: center;
          justify-items: center;
        }

        .program-kotak {
          flex-shrink: 0;
          width: 400px;
          max-width: 400px;
          height: 230px;
          padding: 24px;
          background: linear-gradient(180deg, #fffbe2, #fff29e);
          border: 1px solid #e4e4e4a6;
          border-radius: 18px;
          text-align: center;
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
          transition: all 0.3s;
        }

        .program-kotak:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.2);
          cursor: pointer;
        }

        .program-nomor {
          font-weight: bold;
          font-size: 14px;
          margin: 0 0 8px 0;
        }

        .program-kotak h2 {
          margin: 0 0 8px 0;
          font-size: 24px;
          font-weight: 600;
          font-family: var(--font-instrument-serif), serif;
          background-image: linear-gradient(90deg, #cc220b, #f0681a);
          -webkit-background-clip: text;
          color: transparent;
          display: inline-block;
        }

        .program-kotak p {
          margin: 0;
          line-height: 1.6;
          font-family: var(--font-plus-jakarta-sans), sans-serif;
        }
      `}</style>

      <div className="program-header">
        <p className="program-subjudul">Explore 8EH Radio ITB</p>
        <h1 className="program-judul-utama">Cakru 32 R32ON's Programs</h1>
      </div>

      <div className="program-daftar">
        <div className="program-kotak">
          <p className="program-nomor">Tim Siaran 1</p>
          <h2>KeSSemSem: Kisah Emosi Seputar SukaSukaan</h2>
          <p>
            Mengupas problematika perasaan mahasiswa dalam kisah romansa dan
            mengajak audiens untuk menginvestigasinya secara objektif.
          </p>
        </div>

        <div className="program-kotak">
          <p className="program-nomor">Tim Siaran 2</p>
          <h2>PAP: Perasaan Aku, Perasaan Kamu</h2>
          <p>
            membahas perbedaan kisah percintaan zaman dulu dan sekarang, mulai
            dari bagaimana cara ber-PDKT, mengungkapkan perasaan, hingga masa
            dating
          </p>
        </div>

        <div className="program-kotak">
          <p className="program-nomor">Tim Siaran 3</p>
          <h2>Spill the ITeaB</h2>
          <p>
            Membahas mengenai hal-hal yang belum diketahui kebenarannya selama
            berkuliahi di ITB
          </p>
        </div>

        <div className="program-kotak">
          <p className="program-nomor">Tim Siaran 4</p>
          <h2>SKS! Suka, Kaget, Susah</h2>
          <p>
            Mengangkat kisah mahasiswa & alumni ITB yang IPK-nya pas-pasan,
            tapi hidupnya tetap jalan bahkan sukses.
          </p>
        </div>

        <div className="program-kotak">
          <p className="program-nomor">Tim Siaran 5</p>
          <h2>BEATS! (BEhind the hiTS)</h2>
          <p>
            Membahas perjalanan sebuah lagu dan kilas dibalik lagu lagu Viral,
            mulai dari produksi, aransemen hingga pesan tersirat yang dibawakan
          </p>
        </div>

        <div className="program-kotak">
          <p className="program-nomor">Tim Siaran 6</p>
          <h2>Lalu: Lain Waktu Lain Lagu</h2>
          <p>
            Program siaran yang membahas tren musik dari berbagai dekade yang
            bertujuan untuk mengajak pendengar bernostalgia dan melihat kembali
            tren musik yang hits pada masanya
          </p>
        </div>

        <div className="program-kotak">
          <p className="program-nomor">Tim Siaran 7</p>
          <h2>MANTRA: Misteri Antar Tradisi</h2>
          <p>
            Mengulik berbagai tradisi, budaya dan adat istiadat di Nusantara,
            khususnya mengenai kepercayaan, benda pusaka, hingga kebiasaan adat
            yang masih menjadi misteri. Setiap episode/siaran membahas tradisi
            unik dari daerah tertentu, mulai dari latar belakang, pelaksanaan
            hingga kepercayaan yang masih dipegang.
          </p>
        </div>

        <div className="program-kotak">
          <p className="program-nomor">Tim Siaran 8</p>
          <h2>Malam! Mereka Ada Dalam Kelam</h2>
          <p>
            Program siaran yang membahas kisah-kisah horror nyata dari zaman
            dulu (sebelum era digital yang masif) yang dapat berupa cerita horor
            rakyat, pengalaman nyata seseorang, dan lainnya
          </p>
        </div>

        <div className="program-kotak">
          <p className="program-nomor">Tim Siaran 9</p>
          <h2>Investig8</h2>
          <p>
            Membahas kasus kriminal kisah nyata dengan 8 fakta menarik dari kasus
            tersebut
          </p>
        </div>

        <div className="program-kotak">
          <p className="program-nomor">Tim Siaran 10</p>
          <h2>CASE : Criminal Archive's & Secret Evidence's</h2>
          <p>
            Membahas kasus-kasus kriminal dengan pelaku wanita sekaligus
            membahas faktor psikologis didalamnya.
          </p>
        </div>
      </div>
    </section>
  );
}