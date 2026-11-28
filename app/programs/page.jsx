import Navbar from "@/app/components/Navbar";
import FooterSection from "@/app/components/FooterSection";
import HeroPrograms from "@/app/components/programs/HeroPrograms"

export default function ProgramsPage() {
  return (
    <main className="bg-[#FEFBF8] overflow-x-hidden font-sans">
      <Navbar />

      <section className="hero-programs">
        <HeroPrograms />
      </section>

      <section className="our-programs">

      </section>

      <section className="deretan-video w-full bg-[#FEFBF8] px-6 py-10 md:px-12 Lg:px-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">

          {/* Center Content */}

        </div>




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
                grid-template-columns: 1fr;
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

=======
      <div className="featured-container">
        <h2>Featured Programs</h2>
        <div className="featured-grid">
          <a
            href="https://www.instagram.com/p/DKCKgOjyM9p/?lqvp=MW1yNnU5OXkxMTFhNw=="
            target="_blank"
            rel="noopener noreferrer"
            className="featured-card"
          >
            <img
              src="/featured programs/8GET2GETHER.jpg"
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
              src="/featured programs/CTRL.jpg"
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
              src="/featured programs/KUMAL.jpg"
              alt="KUMAL"
            />
            </a>
          </div>
        </div>
      </section>
>>>>>>> 6926b6c088563d5fc52a793969d274d9003d6efe

      <FooterSection />
    </main >
  );
}