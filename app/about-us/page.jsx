import Image from "next/image";
import Navbar from "@/app/components/Navbar";
import FooterSection from "@/app/components/FooterSection";
import LearnMoreButton from "./LearnMoreButton";

{
  /* function SVG buat icon vector */
}
function Icon({ children }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      className="w-6 h-6"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
{
  /* function tambahan buat icon vector stroke dalam path*/
}
function Path(props) {
  return (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      {...props}
    />
  );
}

{
  /* Icon email */
}
const IconEmail = () => (
  <Icon>
    <Path d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </Icon>
);
{
  /* Icon telfon */
}
const IconTelfon = () => (
  <Icon>
    <Path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </Icon>
);
{
  /* Icon lokasi */
}
const IconLokasi = () => (
  <Icon>
    <Path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <Path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </Icon>
);

const decorations = [
  {
    src: "/vstock-aboutus-1.svg",
    className: "hidden md:block right-[10%] top-8 w-28 -rotate-12",
  },
  {
    src: "/vstock-aboutus-2.svg",
    className: "-right-10 bottom-[12%] w-32 rotate-12 md:-right-12 md:w-52",
  },
  {
    src: "/vstock-aboutus-3.svg",
    className: "-left-12 top-4 w-36 -scale-x-100 md:-left-10 md:w-60",
  },
  {
    src: "/vstock-aboutus-4.svg",
    className: "hidden md:block left-[14%] bottom-12 w-16 -rotate-12",
  },
];

//icons discover
const phoneicon = ({ className }) => (
  <svg 
  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
  <path d="M10.5 18.75a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Z" />
  <path fillRule="evenodd" d="M8.625.75A3.375 3.375 0 0 0 5.25 4.125v15.75a3.375 3.375 0 0 0 3.375 3.375h6.75a3.375 3.375 0 0 0 3.375-3.375V4.125A3.375 3.375 0 0 0 15.375.75h-6.75ZM7.5 4.125C7.5 3.504 8.004 3 8.625 3H9.75v.375c0 .621.504 1.125 1.125 1.125h2.25c.621 0 1.125-.504 1.125-1.125V3h1.125c.621 0 1.125.504 1.125 1.125v15.75c0 .621-.504 1.125-1.125 1.125h-6.75A1.125 1.125 0 0 1 7.5 19.875V4.125Z" clipRule="evenodd" />
</svg>
);

//icon discover card 2 (Production Excellence)
const radioicon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className={className || "size-6"}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m3.75 7.5 16.5-4.125M12 6.75c-2.708 0-5.363.224-7.948.655C2.999 7.58 2.25 8.507 2.25 9.574v9.176A2.25 2.25 0 0 0 4.5 21h15a2.25 2.25 0 0 0 2.25-2.25V9.574c0-1.067-.75-1.994-1.802-2.169A48.329 48.329 0 0 0 12 6.75Zm-1.683 6.443-.005.005-.006-.005.006-.005.005.005Zm-.005 2.127-.005-.006.005-.005.005.005-.005.005Zm-2.116-.006-.005.006-.006-.006.005-.005.006.005Zm-.005-2.116-.006-.005.006-.005.005.005-.005.005ZM9.255 10.5v.008h-.008V10.5h.008Zm3.249 1.88-.007.004-.003-.007.006-.003.004.006Zm-1.38 5.126-.003-.006.006-.004.004.007-.006.003Zm.007-6.501-.003.006-.007-.003.004-.007.006.004Zm1.37 5.129-.007-.004.004-.006.006.003-.004.007Zm.504-1.877h-.008v-.007h.008v.007ZM9.255 18v.008h-.008V18h.008Zm-3.246-1.87-.007.004L6 16.127l.006-.003.004.006Zm1.366-5.119-.004-.006.006-.004.004.007-.006.003ZM7.38 17.5l-.003.006-.007-.003.004-.007.006.004Zm-1.376-5.116L6 12.38l.003-.007.007.004-.004.007Zm-.5 1.873h-.008v-.007h.008v.007ZM17.25 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Zm0 4.5a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
    />
  </svg>
);

//icon discover card 3 (Interactive Community)
const chaticon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className={className || "size-6"}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
    />
  </svg>
);

// bagian discover 8eh
const discover8eh = [
  {
    num: 1,
    icon: phoneicon,
    title: "Creative Content Hub",
    description:
      "Sebagai radio mahasiswa pertama di ITB, 8EH Radio hadir untuk menghadirkan konten yang tidak hanya menghibur, tapi juga menggugah pikiran dan menyuarakan aspirasi kampus.",
  },
  {
    num: 2,
    icon: radioicon,
    title: "Production Excellence",
    description:
      "Di balik program siaran kami, ada proses panjang dan seru yang dijalani oleh para Kru. Mulai dari konsep hingga on-air yang profesional.",
  },
  {
    num: 3,
    icon: chaticon,
    title: "Interactive Community",
    description:
      "Salah satu kekuatan utama 8EH Radio ITB adalah kedekatannya dengan pendengar. Kami membuka ruang interaksi yang hangat dan bermakna.",
  },
];

const discoverDecorations = [
  {
    src: "/vstock-3.png",
    alt: "Dekorasi kiri bawah",
    className:
      "-left-16 bottom-4 w-56 md:w-80 opacity-40 pointer-events-none select-none",
  },
  {
    src: "/vstock-4.png",
    alt: "Dekorasi kanan atas",
    className:
      "-right-12 -top-6 w-64 md:w-96 opacity-55 pointer-events-none select-none",
  },
];

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        {/* TODO: Bangun ulang halaman "About Us" di sini. */}

        <section className="relative flex min-h-svh items-center justify-center overflow-hidden px-6 text-center text-white bg-[radial-gradient(ellipse_at_50%_40%,#F7931E_0%,#F15A24_40%,#ffffff_85%)]">
          {decorations.map(({ src, className }) => (
            <Image
              key={src}
              src={src}
              alt=""
              aria-hidden="true"
              width={400}
              height={400}
              className={`pointer-events-none absolute z-0 h-auto select-none ${className}`}
            />
          ))}

          <div className="relative z-10 max-w-5xl">
            <h1 className="font-accent text-6xl sm:text-7xl md:text-9xl">
              8EH Radio ITB
            </h1>
            <p className="font-body mt-6 text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
              Menyatukan komunitas ITB lewat konten kreatif.
            </p>
            <div className="mt-8 flex justify-center">
              <LearnMoreButton />
            </div>
          </div>
        </section>

        {/*TIMELINE SECTION*/}
        <section
          id="our-journey"
          className="relative grid min-h-screen w-full grid-cols-1 items-center gap-12 bg-cover bg-center bg-no-repeat px-6 py-20 md:grid-cols-2 md:px-16"
          style={{ backgroundImage: "url('/gradasi oren putih.jpg')" }}
        >
          <div className="flex items-center justify-center">
        <img
          src="/mic-vstock.png"
          alt="Vintage Microphone"
          className="h-auto w-full max-w-md rounded-2xl object-contain shadow-xl"
        />
      </div>

          <div>
            <h2 className="font-accent text-4xl font-bold tracking-wide text-gray-900 md:text-5xl">
              Our Journey
            </h2>
            <p className="mt-2 font-serif text-3xl text-red-600">
              Passion for Campus Broadcasting
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-x-6">
              <input
                type="radio"
                name="year"
                id="y1963"
                className="peer/a sr-only"
                defaultChecked
              />
              <label
                htmlFor="y1963"
                className="cursor-pointer rounded-full bg-red-600 px-6 py-3 font-bold text-white peer-checked/a:bg-red-800 peer-focus-visible/a:ring-4"
              >
                1963
              </label>

              <input
                type="radio"
                name="year"
                id="y1978"
                className="peer/b sr-only"
                defaultChecked
              />
              <label
                htmlFor="y1978"
                className="cursor-pointer rounded-full bg-red-600 px-6 py-3 font-bold text-white peer-checked/a:bg-red-800 peer-focus-visible/a:ring-4"
              >
                1978
              </label>

              <input
                type="radio"
                name="year"
                id="y1999"
                className="peer/c sr-only"
                defaultChecked
              />
              <label
                htmlFor="y1999"
                className="cursor-pointer rounded-full bg-red-600 px-6 py-3 font-bold text-white peer-checked/a:bg-red-800 peer-focus-visible/a:ring-4"
              >
                1999
              </label>

              <input
                type="radio"
                name="year"
                id="y2026"
                className="peer/d sr-only"
                defaultChecked
              />
              <label
                htmlFor="y2026"
                className="cursor-pointer rounded-full bg-red-600 px-6 py-3 font-bold text-white peer-checked/a:bg-red-800 peer-focus-visible/a:ring-4"
              >
                2026
              </label>

              <p className="mt-8 hidden w-full text-lg leading-loose text-gray-800 peer-checked/a:block">
                Pada 20 Mei 1963, 8EH resmi didirikan oleh mahasiswa Teknik
                Elektro ITB sebagai radio komunitas eksperimental. Menggunakan
                pemancar bekas Angkatan Laut Jepang, mereka mendapatkan call
                sign "8EH" dari ITU dan menjadi radio FM kedua di Indonesia
                setelah RRI.
              </p>

              <p className="mt-8 hidden w-full text-lg leading-loose text-gray-800 peer-checked/b:block">
                Pada 21 Januari 1978, setelah menjadi corong utama pergerakan
                mahasiswa, terutama siaran Buku Putih Perjuangan Mahasiswa.
                Stasiun ini disegel oleh Kopkamtib Jawa Barat, terkait aktivitas
                kritis terhadap pemerintah Orde Baru. Siaran dihentikan sejak
                awal 1980-an, di saat 8EH dianggap berbahaya sebagai medium
                perjuangan mahasiswa.
              </p>

              <p className="mt-8 hidden w-full text-lg leading-loose text-gray-800 peer-checked/c:block">
                Setelah vakum selama hampir dua dekade, 8EH kembali mengudara
                pada 31 Desember 1999. Mulai saat itu, formatnya berkembang
                menjadi radio komunitas "edutainment", mengudara di 107.9 FM dan
                streaming online.
              </p>

              <p className="mt-8 hidden w-full text-lg leading-loose text-gray-800 peer-checked/d:block">
                8EH Radio ITB memperluas fokusnya dari sekadar radio
                konvensional menjadi platform konten dan media, dan juga
                mengudara secara daring di situs 8ehradioitb.com. 8EH Radio ITB
                terus berinovasi dan bertransformasi agar selalu relevan dengan
                perkembangan zaman, memperkuat posisinya sebagai unit yang
                bergerak aktif di bidang media.
              </p>
            </div>
          </div>
        </section>

        {/* MANAGEMENT BOARD SECTION */}
        <section id="management-board" className="bg-white py-24 px-6">
          <div className="max-w-6xl mx-auto">
            {/* Heading */}
            <div className="text-center mb-14">
              <h2 className="font-accent text-4xl md:text-5xl font-bold tracking-wide text-gray-900">
                MANAGEMENT BOARD
              </h2>

              <p className="font-body text-sm md:text-base text-gray-500 mt-3">
                Temui para personel keren dibalik 8EH Radio ITB
              </p>
            </div>

            {/* Organization Chart */}
            <div className="flex flex-col items-center">
              {/* General Manager */}
              <div className="bg-red-600 text-white rounded-xl px-10 py-5 text-center shadow-md hover:-translate-y-1 transition duration-300">
                <h3 className="font-bold text-sm">General Manager</h3>
              </div>

              {/* Connector */}
              <div className="w-0.5 h-10 bg-red-300"></div>

              {/* Division Boxes */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full">
                {[
                  "General Secretary",
                  "Human Resource Development Director",
                  "Research & Development Director",
                  "Brand Awareness Director",
                  "Station Director",
                  "Public Relations Director",
                ].map((division, index) => (
                  <div
                    key={index}
                    className="relative flex flex-col items-center"
                  >
                    {/* Small connector */}
                    <div className="w-0.5 h-5 bg-red-300"></div>

                    {/* Division Card */}
                    <div className="w-full min-h-24 flex items-center justify-center text-center bg-red-600 text-white rounded-xl p-4 shadow-md hover:bg-red-700 hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                      <h3 className="font-body font-semibold text-xs md:text-sm">
                        {division}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bagian discover */}
        <section className="relative overflow-hidden py-20 px-6 bg-gradient-to-b from-red-200 via-orange-200 to-yellow-100">
          {discoverDecorations.map((dec, index) => (
       <img
         key={index}

         src={dec.src}
         alt={dec.alt}
         className={`absolute ${dec.className}`}
       />
     ))}
          
            <div className="relative z-10 max-w-6xl mx-auto">

            <h2 className="text-4xl font-bold text-center mb-8">
              Discover the vibrant world of 8EH Radio ITB
            </h2>

            <p className="text-center max-w-4xl text-black-600 text-lg mx-auto mb-12">
              Dari konten kreatif hingga siaran interaktif, temukan berbagai program menarik yang kami tawarkan.
            </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                {discover8eh.map((card) => {
                  const Icon = card.icon;

                  return (
                    <div
                      key={card.num}
                      className=" group p-8 rounded-3xl border-orange-100 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-100
                      hover:-translate-y-3 hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex items-center gap-4 mb-6">
                        <div className="bg-gradient-to-br from-orange-600 to-yellow-500 p-4 rounded-full shadow-md">
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-[#D83A1E]">
                        {card.title}
                      </h3>
                    </div> 


                      <p className="text-base text-gray-600 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

        {/* Get In Touch. */}
        <section className="relative py-24 bg-gradient-to-b from-white via-yellow-100 to-orange-200">
          {/* Teks Awal. */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-5xl md:text-6xl text-gray-800 tracking-tight mb-4">
              Get in Touch
            </h2>
            <p className="font-body text-gray-600 mb-16">
              We'd love to hear from you! Reach out for inquiries or
              collaborations.
            </p>

            {/* List kontak, dibuat grid. */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 mt-1 flex-shrink-0 text-gray-600">
                    <IconEmail />
                  </div>
                  <div>
                    <h3 className="font-body font-bold text-lg text-gray-900 mb-1">
                      Email
                    </h3>
                    <a
                      href="mailto:8eh_itb@km.itb.ac.id"
                      className="font-body text-gray-700 hover:underline"
                    >
                      8eh_itb@km.itb.ac.id
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 mt-1 flex-shrink-0 text-gray-600">
                    <IconTelfon />
                  </div>
                  <div>
                    <h3 className="font-body font-bold text-lg text-gray-900 mb-1">
                      Phone
                    </h3>
                    <a
                      href="https://wa.me/6281584225370"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-gray-700 hover:underline"
                    >
                      +6281584225370
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 mt-1 flex-shrink-0 text-gray-600">
                    <IconLokasi />
                  </div>
                  <div>
                    <h3 className="font-body font-bold text-lg text-gray-900 mb-1">
                      Office
                    </h3>
                    <p className="font-body text-gray-700">
                      Jl. Ganesha No. 10, Bandung, Indonesia
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Peta Lokasi. */}
          <div className="peta-lokasi">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.0148092434033!2d107.60949991669142!3d-6.8888290166063415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6578d4253e7%3A0x136b7b51bcb1002d!2sSunken%20Court%2C%20ITB!5e0!3m2!1sid!2sid!4v1795771797679!5m2!1sid!2sid"
            className="w-full h-100"
            style={{border: 0}}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin">
            </iframe>
            <style>{`
              .peta-lokasi {
              margin-top: 48px;
              border-radius: 16px;
              overflow: hidden;
              box-shadow: 0 8px 16px rgba(0, 0, 0, 0.5);
              transition: all 0.3s;
              }

              .peta-lokasi:hover {
              transform: translateY(-8px);
              box-shadow: 0 12px 24px rgba(0, 0, 0, 0.5);
              }
              `}</style>
            </div>
        </section>
      </main>
      <FooterSection />
    </div>
  );
}
