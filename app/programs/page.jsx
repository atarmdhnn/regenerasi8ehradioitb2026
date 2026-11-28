import Navbar from "@/app/components/Navbar";
import FooterSection from "@/app/components/FooterSection";
import HeroPrograms from "@/app/components/programs/HeroPrograms"
import OurPrograms from "@/app/components/programs/OurPrograms";

export default function ProgramsPage() {
  return (
    <main className="bg-[#FEFBF8] overflow-x-hidden font-sans">
      <Navbar />

      <section className="hero-programs">
        <HeroPrograms />
      </section>

      <section className="our-programs">
        <OurPrograms />
      </section>

      <section className="Youtube-Programs">
        <section className="relative overflow-hidden bg-[#FFFDFB] px-6 py-16 md:px-16">
          {/* Bulatan warna pudar di latar belakang */}
          <div className="absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-red-200/50 blur-3xl" />
          <div className="absolute -bottom-16 right-10 h-72 w-72 rounded-full bg-amber-200/60 blur-3xl" />

          {/* Gambar mikrofon pojok kanan atas */}
          <img
            src="/mic-decoration.png"
            alt="Mikrofon"
            className="absolute right-4 top-4 hidden w-36 md:block"
          />

          <div className="relative mx-auto max-w-6xl">
            {/* Bagian Judul dan Tombol Panah */}
            <div className="mb-8 flex items-end justify-between md:pr-32">
              <h2 className="font-serif text-3xl text-neutral-900 md:text-5xl">
                Discover Our Exciting <br />
                Programs at 8EH Radio ITB
              </h2>

              <div className="flex gap-2">
                <button className="h-10 w-10 rounded-full border bg-white text-neutral-700 shadow-sm hover:bg-neutral-100">
                  &lt;
                </button>
                <button className="h-10 w-10 rounded-full border bg-white text-neutral-700 shadow-sm hover:bg-neutral-100">
                  &gt;
                </button>
              </div>
            </div>

            {/* Kotak Kuning Tempat 3 Video */}
            <div className="grid grid-cols-1 gap-6 rounded-3xl bg-gradient-to-b from-[#FFFDF9] to-[#FDEFC6] p-6 shadow-sm md:grid-cols-3 md:p-8">

              {/* Video 1 */}
              <div className="flex flex-col items-center text-center">
                <img
                  src="/thumb-1.jpg"
                  alt="TerpiKAT dalam Barisan"
                  className="mb-4 aspect-video w-full rounded-2xl object-cover"
                />
                <h3 className="mb-3 text-base font-medium text-neutral-800">
                  TerpiKAT dalam Barisan | CTRL! Coba Tanya Radio Lo! #4
                </h3>
                <a
                  href="https://www.youtube.com/watch?v=GANTI_LINK_1"
                  target="_blank"
                  className="mt-auto text-sm font-bold text-orange-600 hover:underline"
                >
                  Watch &gt;
                </a>
              </div>

              {/* Video 2 */}
              <div className="flex flex-col items-center text-center">
                <img
                  src="/thumb-2.jpg"
                  alt="Tanpa Jakang & Jahim"
                  className="mb-4 aspect-video w-full rounded-2xl object-cover"
                />
                <h3 className="mb-3 text-base font-medium text-neutral-800">
                  Tanpa Jakang &amp; Jahim: Si Paling Unik di Lautan Teknik ITB | CTRL! Coba Tanya Radio Lo! #3
                </h3>
                <a
                  href="https://www.youtube.com/watch?v=GANTI_LINK_2"
                  target="_blank"
                  className="mt-auto text-sm font-bold text-orange-600 hover:underline"
                >
                  Watch &gt;
                </a>
              </div>

              {/* Video 3 */}
              <div className="flex flex-col items-center text-center">
                <img
                  src="/thumb-3.jpg"
                  alt="Jangan Pulang Kampus Terlalu Malam"
                  className="mb-4 aspect-video w-full rounded-2xl object-cover"
                />
                <h3 className="mb-3 text-base font-medium text-neutral-800">
                  Jangan Pulang Kampus Terlalu Malam.... | CTRL! Coba Tanya Radio Lo! #2
                </h3>
                <a
                  href="https://www.youtube.com/watch?v=GANTI_LINK_3"
                  target="_blank"
                  className="mt-auto text-sm font-bold text-orange-600 hover:underline"
                >
                  Watch &gt;
                </a>
              </div>

            </div>
          </div>
        </section>
      </section>

      <section className="featured-programs">
        <style>{`
          .featured-programs {
          font-family: var(--font-plus-jakarta-sans), sans-serif;
          padding: 60px;
          justify-content: center;
          background-image:
          linear-gradient(rgba(0, 0, 0, 0.5) 0%, rgba(255, 255, 255, 1.0) 100%),
          url('/highlights-bg.png');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;

          .featured-container {
            margin: 0 auto;
            justify-content: center;
          }
          .featured-container h2 {
            text-align: center;
            font-family: var(--font-instrument-serif), serif;
            font-size: 2.75rem;
            font-weight: 400;
            margin: 0 0 3.5rem 0;
            color: #f8f8f8;
          }
          .featured-grid {
            display: grid;
            grid-template-columns: repeat(3, auto);
            gap: 32px;
            align-items: center;
            gap: 32px;
            justify-items: center;
            place-content: center;
          }

          /* card base buat anaura */
          .featured-card { 
            aspect-ratio: 3/4;
            width: 244px;
            border-radius: 18px;
            background: rgba(255, 255, 255, 0.06);
            align-items: center;
            justify-items: center;
            display: flex;
            justify-content: center;
            color: rgba(255, 255, 255, 0.6);
            font-size: 0.95rem;
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
            transition: all 0.21s ease-in-out;
          }  
          .featured-card:hover {
            transform: scale(1.05); 
          }
          @media  (max-width: 900px) {
            .featured-grid {
              grid-template-columns: repeat(2, auto);
              gap: 28px;
              max-width: 360px;
              margin: 0 auto;
            }
          }
          @media  (max-width: 600px) {
            .featured-grid {
              grid-template - columns: 1fr;
              max-width: 360px;
              margin: 0 auto;
            }
          }
        }
        `}</style>
        <style>{`
        .featured-card {
          overflow: hidden;
          border: none;
          display: block;
          text-decoration: none;
        }
        .featured-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
      `}</style>
        <div className="featured-container">
          <h2>8EH's Featured Programs</h2>
          <div className="featured-grid">
            <a
              href="https://www.instagram.com/p/DKCKgOjyM9p/?lqvp=MW1yNnU5OXkxMTFhNw=="
              target="_blank"
              rel="noopener noreferrer"
              className="featured-card"
            >
              <img
                src="/public\featured-programs/6GET2GETHER.jpg"
                alt="Get2gether Dulu vs Sekarang"
              />
            </a>

            <a
              href="https://www.instagram.com/p/DL4t269Jt-B/?bqrl=amp1OWRuOGczeml5"
              target="_blank"
              rel="noopener noreferrer"
              className="featured-card"
            >
              <img
                src="/public\featured-programs/CTRL.jpg"
                alt="CTRL!"
              />
            </a>

            <a
              href="https://www.instagram.com/p/DMKN7O0pgbx/?knvt=aGZzbXhueDJvN3l6"
              target="_blank"
              rel="noopener noreferrer"
              className="featured-card"
            >
              <img
                src="/public\featured-programs/KUMAL.jpg"
                alt="KUMAL"
              />
            </a>
          </div>
        </div>
      </section>

      <section className="join-us w-full bg-[#FEFBF8] px-6 py-10 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">

          {/* Left Content */}
          <div className="w-full flex-1 text-center md:text-left">

            <span className="mb-3 inline-block rounded-full bg-red-100 px-4 py-2 text-sm font-semibold tracking-wide text-red-600">
              8EH RADIO ITB
            </span>

            <h2 className="mb-4 text-3xl font-bold text-[#222222] md:text-4xl lg:text-5xl">
              Join Us on <span className="italic">YouTube</span>
            </h2>

            <p className="mb-6 max-w-xl text-sm leading-6 text-gray-600 md:text-base">
              Get closer to 8EH Radio ITB! Explore our videos, discover exciting
              content, and enjoy every moment with us through our YouTube channel.
            </p>

            <a
              href="https://www.youtube.com/@8EHRadioITB"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-red-600 px-8 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              Visit Our YouTube
            </a>

            <p className="mt-4 text-sm text-gray-500">
              Stay tuned and be part of our journey!
            </p>

          </div>

          {/* Right Content: Image to Video */}
          <div className="flex w-full flex-1 justify-center md:justify-end">
            <div className="w-full max-w-sm rounded-3xl border border-white/60 bg-white/30 p-4 shadow-xl shadow-gray-400/10 backdrop-blur-md">

              <details className="group overflow-hidden rounded-2xl">

                {/* YouTube Image */}
                <summary className="relative block cursor-pointer list-none">
                  <img
                    src="/youtube.png"
                    alt="8EH Radio ITB YouTube"
                    className="w-full object-contain"
                  />

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-2xl text-white shadow-lg transition duration-300 group-hover:scale-110">
                      ▶
                    </div>
                  </div>
                </summary>

                {/* YouTube Video */}
                <div className="hidden group-open:block">
                  <iframe
                    className="aspect-video w-full"
                    src="https://www.youtube.com/embed/IZvpWoAoPyc?autoplay=1"
                    title="8EH Radio ITB YouTube Video"
                    allow="autoplay; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>

              </details>
            </div>
          </div>

        </div>
      </section>


      <FooterSection />
    </main >
  )
}