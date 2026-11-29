import Navbar from "@/app/components/Navbar";
import FooterSection from "@/app/components/FooterSection";
import HeroPrograms from "@/app/components/Programs/HeroPrograms";
import OurPrograms from "@/app/components/programs/OurPrograms";

export default function ProgramsPage() {
  return (
    <main className="bg-[#FEFBF8] overflow-x-hidden font-sans">
      <Navbar />

      <section className="hero-programs">
        <HeroPrograms />
      </section>

      <section id="our-programs" className="our-programs">
        <OurPrograms />
      </section>

      <section className="Youtube-Programs">
        <style>{`
          .youtube-programs-content {
            position: relative;
            overflow: hidden;
            background: #FFFDFB;
            padding: 4rem 1.5rem;
          }

          .youtube-programs-glow {
            position: absolute;
            width: 18rem;
            height: 18rem;
            border-radius: 9999px;
            filter: blur(64px);
          }

          .youtube-programs-glow-left {
            left: -5rem;
            top: 50%;
            transform: translateY(-50%);
            background: rgb(254 202 202 / 50%);
          }

          .youtube-programs-glow-right {
            right: 2.5rem;
            bottom: -4rem;
            background: rgb(253 230 138 / 60%);
          }

          .youtube-programs-container {
            position: relative;
            max-width: 72rem;
            margin: 0 auto;
          }

          .youtube-programs-header {
            display: flex;
            align-items: flex-end;
            justify-content: space-between;
            margin-bottom: 2rem;
          }

          .youtube-programs-title {
            margin: 0;
            color: #171717;
            font-family: var(--font-instrument-serif), serif;
            font-size: 3rem;
            font-weight: 400;
            line-height: 2.25rem;
          }

          .youtube-programs-grid {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: 1.5rem;
            padding: 1.5rem;
            border-radius: 1.5rem;
            background: linear-gradient(to bottom, #FFFDF9, #FDEFC6);
            box-shadow: 0 1px 2px rgb(0 0 0 / 5%);
          }

          .youtube-programs-card {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
          }

          .youtube-programs-thumbnail {
            width: 100%;
            aspect-ratio: 16 / 9;
            margin-bottom: 1rem;
            border-radius: 18px;
            object-fit: cover;
            transition: all 0.21s ease-in-out;
          }
          
          .youtube-programs-thumbnail:hover {
            transform: scale(1.05); 
            cursor: pointer;
          }

          .youtube-programs-card-title {
            margin: 0 0 0.75rem;
            color: #262626;
            font-size: 1rem;
            font-weight: 500;
            line-height: 1.5rem;
          }

          .youtube-programs-watch {
            margin-top: auto;
            color: #ea580c;
            font-size: 0.875rem;
            font-weight: 700;
            line-height: 1.25rem;
            text-decoration: none;
          }

          .youtube-programs-watch:hover {
            color: #df360c;
          }

          @media (min-width: 768px) {
            .youtube-programs-content {
              padding-right: 4rem;
              padding-left: 4rem;
            }

            .youtube-programs-mic {
              display: block;
            }

            .youtube-programs-header {
              padding-right: 8rem;
            }

            .youtube-programs-title {
              font-size: 3rem;
              line-height: 1;
            }

            .youtube-programs-grid {
              grid-template-columns: repeat(3, minmax(0, 1fr));
              padding: 2rem;
            }
          }
        `}</style>
        <section className="youtube-programs-content">
          <div aria-hidden="true" className="youtube-programs-glow youtube-programs-glow-left" />
          <div aria-hidden="true" className="youtube-programs-glow youtube-programs-glow-right" />

          <div className="youtube-programs-container">
            <div className="youtube-programs-header">
              <h2 className="youtube-programs-title">
                Discover Our Exciting <br />
                Programs at 8EH Radio ITB
              </h2>
            </div>

            <div className="youtube-programs-grid">
              <div className="youtube-programs-card">
                <a
                  href="https://youtu.be/W99bl_SHbhA"
                  target="_blank"
                >
                  <img
                    src="https://img.youtube.com/vi/W99bl_SHbhA/hqdefault.jpg"
                    alt="TerpiKAT dalam Barisan"
                    className="youtube-programs-thumbnail"
                  />
                </a>
                <h3 className="youtube-programs-card-title">
                  TerpiKAT dalam Barisan | CTRL! Coba Tanya Radio Lo! #4
                </h3>
                <a
                  href="https://www.youtube.com/watch?v=W99bl_SHbhA"
                  target="_blank"
                  className="youtube-programs-watch"
                >
                  Watch &gt;
                </a>
              </div>

              <div className="youtube-programs-card">
                <a
                  href="https://youtu.be/2M-4iEnzavk"
                  target="_blank"
                >
                  <img
                    src="https://img.youtube.com/vi/2M-4iEnzavk/hqdefault.jpg"
                    alt="Tanpa Jakang & Jahim"
                    className="youtube-programs-thumbnail"
                  />
                </a>
                <h3 className="youtube-programs-card-title">
                  Tanpa Jakang &amp; Jahim: Si Paling Unik di Lautan Teknik ITB | CTRL! Coba Tanya Radio Lo! #3
                </h3>
                <a
                  href="https://www.youtube.com/watch?v=2M-4iEnzavk"
                  target="_blank"
                  className="youtube-programs-watch"
                >
                  Watch &gt;
                </a>
              </div>

              <div className="youtube-programs-card">
                <a
                  href="https://youtu.be/PgCrH2tLD3M"
                  target="_blank"
                >
                  <img
                    src="https://img.youtube.com/vi/PgCrH2tLD3M/hqdefault.jpg"
                    alt="Jangan Pulang Kampus Terlalu Malam"
                    className="youtube-programs-thumbnail"
                  />
                </a>
                <h3 className="youtube-programs-card-title">
                  Jangan Pulang Kampus Terlalu Malam.... | CTRL! Coba Tanya Radio Lo! #2
                </h3>
                <a
                  href="https://www.youtube.com/watch?v=PgCrH2tLD3M"
                  target="_blank"
                  className="youtube-programs-watch"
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
            cursor: pointer;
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
              href="https://www.instagram.com/p/DKCKgOjyM9p/"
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
              href="https://www.instagram.com/p/DL4t269Jt-B/"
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
              href="https://www.instagram.com/p/DMKN7O0pgbx/"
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

    <section className="join-us w-full bg-[linear-gradient(to_bottom,#FFFFFF_0%,#FCE3DD_50%,#FFFFFF_100%)] px-6 py-10 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">

          {/* Left Content */}
          <div className="w-full flex-1 text-center md:text-left">

            <span className="mb-3 inline-block rounded-full bg-[#FCE8E2] px-4 py-2 text-sm font-semibold tracking-wide text-[#D94B2B]">
              RADIO 32 ON
            </span>

            <h2 className="mb-4 font-serif text-4xl font-medium tracking-tight text-[#222222] md:text-5xl lg:text-6xl">
               Join Us <span className="italic text-[#E84B24]">on YouTube</span>
            </h2>

            <p className="mb-6 max-w-xl text-sm leading-6 text-[#666666] md:text-base">
              Get closer to RADIO 32 ON! Explore our videos, discover exciting
              content, and enjoy every moment with us through our YouTube channel.
            </p>

            <a
              href="https://www.youtube.com/@8EHRadioITB"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-[#191919] px-8 py-3 font-semibold text-white transition hover:bg-[#E84B24]"
            >
              Visit Our YouTube
            </a>

            <p className="mt-4 text-sm text-[#888888]">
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
                    src="/Logo Cakru 32 Komunal 1.1.png"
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
                    src="https://www.youtube.com/embed/IZvpWoAoPyc"
                    title="8EH Radio ITB YouTube Video"
                    allow="encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>

              </details>
            </div>
          </div>

        </div>
      </section>


      <FooterSection />
    </main>
  )
}