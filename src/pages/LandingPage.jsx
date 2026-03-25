export default function LandingPage() {
  return (
    <div className="bg-surface selection:bg-primary-container selection:text-on-primary-container">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full flex justify-between items-center px-8 py-4 max-w-none bg-[#fcf9f4]/70 dark:bg-stone-900/70 backdrop-blur-md z-50 shadow-[0_12px_40px_rgba(140,75,85,0.08)]">
        <div className="text-2xl font-serif italic text-[#af2b3e] dark:text-[#ef9da9]">
          OurMemories
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a
            className="text-stone-500 font-medium hover:text-[#8c4b55] transition-colors duration-300 font-body uppercase tracking-widest text-xs"
            href="#"
          >
            Timeline
          </a>
          <a
            className="text-stone-500 font-medium hover:text-[#8c4b55] transition-colors duration-300 font-body uppercase tracking-widest text-xs"
            href="#"
          >
            Upload
          </a>
          <a
            className="text-stone-500 font-medium hover:text-[#8c4b55] transition-colors duration-300 font-body uppercase tracking-widest text-xs"
            href="#"
          >
            Our Story
          </a>
          <a
            className="text-[#af2b3e] font-semibold border-b-2 border-[#af2b3e] pb-1 font-body uppercase tracking-widest text-xs"
            href="#"
          >
            Login
          </a>
        </div>
        <div className="flex items-center space-x-4">
          <span className="material-symbols-outlined text-primary cursor-pointer hover:scale-95 duration-200">
            favorite
          </span>
          <span className="material-symbols-outlined text-primary cursor-pointer hover:scale-95 duration-200">
            settings
          </span>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[921px] flex items-center px-8 lg:px-24 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
            {/* Hero Text Content */}
            <div className="lg:col-span-5 z-10 order-2 lg:order-1">
              <h1 className="text-6xl lg:text-8xl leading-tight text-on-surface mb-6 italic">
                OurMemories
              </h1>
              <p className="font-headline text-3xl lg:text-4xl text-primary mb-8 italic">
                Our Shared Forever.
              </p>
              <p className="font-body text-lg text-secondary max-w-md mb-10 leading-relaxed">
                A digital heirloom for the moments that define us. From the
                first spark to the forever flame, keep every whisper and laugh
                safe here.
              </p>
              <div className="flex space-x-4">
                <button className="bg-primary text-on-primary px-10 py-4 rounded-xl font-body font-semibold hover:shadow-lg transition-all active:scale-95">
                  Enter the Vault
                </button>
              </div>
            </div>

            {/* Hero Image with Asymmetric Frame */}
            <div className="lg:col-span-7 relative order-1 lg:order-2">
              <div className="relative w-full aspect-[4/5] lg:aspect-square rounded-lg overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-700">
                <img
                  alt="Couple laughing"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdpKrhRsEGuEdacNzQQillW1rvfnnK0mlHnAR1V_2beJdn2NCfFWPbz_tkPSxTZXw_NwEU2haT44FGsmXGSDXv5U0db7hYJP5a1SKCIndTSsmgqjIYXepGZ4NqH6Yk02LqK4Zguq0edEX37ivzis2O1KZg7yAe_nYj558LlRZdXgAcao9JDD1duNp8CQ3OsrKgvvcRdAesHGkDHj0VovvLFBs_03O2H-kpeHsque6OILkYE8cpcdw3k2UsuQGm2OczPVt6CSnTTDZC"
                />
              </div>
              {/* Decorative Floating Elements */}
              <div className="absolute -bottom-10 -left-10 w-48 h-64 bg-primary-container/30 backdrop-blur-xl rounded-lg -z-10 transform -rotate-6" />
              <div className="absolute -top-6 -right-6 w-32 h-32 border-2 border-primary/20 rounded-full" />
            </div>
          </div>
        </section>

        {/* Login Section */}
        <section className="py-32 bg-surface-container-low flex flex-col items-center justify-center px-4">
          <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 bg-surface-container-lowest rounded-lg shadow-[0_12px_40px_rgba(140,75,85,0.08)] overflow-hidden">
            {/* Form Side */}
            <div className="p-12 flex flex-col justify-center">
              <div className="mb-8">
                <h2 className="text-3xl font-headline text-on-surface mb-2">
                  Welcome Back
                </h2>
                <p className="font-body text-stone-500 text-sm">
                  Resume your beautiful story together.
                </p>
              </div>
              <form className="space-y-6">
                <div className="space-y-1">
                  <label className="font-label uppercase text-[10px] tracking-widest text-stone-400 block ml-4">
                    The Partner
                  </label>
                  <input
                    className="w-full bg-surface-container-high border-none rounded-md px-6 py-4 focus:ring-2 focus:ring-primary/40 focus:bg-white transition-all outline-none text-on-surface"
                    placeholder="Username"
                    type="text"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-label uppercase text-[10px] tracking-widest text-stone-400 block ml-4">
                    The Secret
                  </label>
                  <input
                    className="w-full bg-surface-container-high border-none rounded-md px-6 py-4 focus:ring-2 focus:ring-primary/40 focus:bg-white transition-all outline-none text-on-surface"
                    placeholder="Password"
                    type="password"
                  />
                </div>
                <div className="flex items-center justify-between text-xs font-body text-stone-500 px-2">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      className="rounded text-primary focus:ring-primary"
                      type="checkbox"
                    />
                    <span>Remember us</span>
                  </label>
                  <a
                    className="hover:text-primary transition-colors"
                    href="#"
                  >
                    Lost the key?
                  </a>
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-on-primary py-4 rounded-xl font-semibold shadow-md hover:bg-on-primary-fixed-variant transition-colors active:scale-[0.98]"
                >
                  Open the Heart
                </button>
              </form>
            </div>

            {/* Aesthetic Image Side */}
            <div className="hidden md:block relative">
              <img
                alt="Engagement ring or hands"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6OMvAHRRU_1wqY2fhKDJ1DNZ8BEBGUcsuHylVtc4gaYY8H51k2lKQrhEuW37F1is4Oinhk6QS9qE0Ztq41ZD_1bP6CCt45JZNb8S3uV83b9tOh9vdwGnaYYXv3t0-0LA31KTSVWnHHsn0_2soFVaDGedA14cBu9vf9QKaVOqid3kEMmjwUpPjiOtqoAF0LZHwtjQu_ReotGs6hjeYZDLScxvFck0jvW-ssqucEZnmj4l4_mFF-fDJawnKE-gZ7L65orz5K-2shMTs"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
              <div className="absolute inset-0 flex items-center justify-center p-12 text-center text-white">
                <p className="font-headline italic text-2xl leading-relaxed">
                  &ldquo;In your arms, I have found my home.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Gallery */}
        <section className="py-32 px-8 lg:px-24">
          <div className="text-center mb-20">
            <span className="font-label uppercase tracking-widest text-primary text-xs mb-4 block">
              Capturing Magic
            </span>
            <h2 className="text-4xl lg:text-5xl font-headline italic">
              Snippets of Us
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-[800px]">
            <div className="md:col-span-2 md:row-span-2 rounded-lg overflow-hidden group relative">
              <img
                alt="Wedding or celebration"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCxB1LOdMZGAaI5hsrwytmGMZJK_xRDe9J_xsNEfjufRUkJpGnxt5nztu6WMstBuWmU-7te7E2h95ZOSntF9oAxM2ZRQO_skMl_U-L8frDxsJFFxwmebCxCjzlsChbqGOxwRzqwEb9QPxakI7tz3ruk-GSp4HjTO_ryQN3za8DnuWZUzkaR1R7fns0fMZG5b0pWVp_NBuDXi6OeHcyeVbxRMjaaBvPvYlPck5yY3-6kD5fvz0yiK0q8hojex8VEi6nLCGtC9Tk9xrt"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <p className="text-white font-headline italic text-xl">
                  The Big Day
                </p>
              </div>
            </div>
            <div className="md:col-span-2 rounded-lg overflow-hidden group relative">
              <img
                alt="Picnic"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd7sWItZ-gt7WtNpeJFczpqVzZDeUENX6aytmP51CuSA-xZv4bWjlDb4RE5ep_G-OE768P6tCH8DncXTQ4MalZ_CbK-yUYESa51KGclCbEpiX91CU7pdu_xMaXUCgz3RJtYzj2WRh7RjKiv95BuG7CeCYxBzNDwcFRFgA3yJDZv_J4faidJWQBg5N9uUrjf3wXW1x-_wJJ2pIBs9m8DbxCFGDS10XB8l8ojRr4cqbUCkOaX1r4B8tBgpImDjlOW6suytrlkjA8s6-k"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <p className="text-white font-headline italic text-xl">
                  Summer Whispers
                </p>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden group relative">
              <img
                alt="Coffee date"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBD5nuWD3Fxg9aWL4hYC8_bKOnVYcA8XKggbWIqDsXI9v-6T775TvxtAduTlZ6Qnkqa-2XPSAG6_UxNUtZmZ48axRdbbP4teMQITSvt4586N0vs09GcLmjZVPVQSOFIdGwtnYT5vWLgBKlgA-UABq9sSQDc_pX4VO8P_lbMi3Qz3cXV2r98Cv-NO3OMjdrH7YOOqfxfRLvH9_4xw18CRoyqkFCSAUCevtAlB0vDbp3Bek05WelmPkHlbsI17G2sWNAvGZsXEx-J6GXF"
              />
            </div>
            <div className="rounded-lg overflow-hidden group relative">
              <img
                alt="Beach sunset"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOi5IOTzr3RdRwAuni1sJMxMPjdl-xVaGpSa0iWycsA_-WjFrDb6-Y5OZ7MJXdxakksPAuy8XhOr4YEmRURP25UcPdj8Q6KEcyarAm4MzgXnsHkytj_8TAecnZyidELn_tdduqfL4KjULb11yMgWqCFKTbFg3Fj1T0j1v25jpUImnWmURPR544qzrjxubK2IG2xi2u9ax1uIpiSRnKyaxRy6ivKnI7JCpq4DSukN-vwoqxosjJwYG01U_0Pz-KURW-jUk9sJVbwXmR"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full flex flex-col items-center justify-center space-y-4 px-4 py-12 bg-[#fcf9f4] dark:bg-stone-950 border-t border-stone-100 dark:border-stone-800">
        <div className="flex flex-wrap justify-center gap-8 mb-4">
          <a
            className="text-stone-400 hover:text-[#8c4b55] transition-opacity duration-300 font-body text-sm font-light"
            href="#"
          >
            Terms of Love
          </a>
          <a
            className="text-stone-400 hover:text-[#8c4b55] transition-opacity duration-300 font-body text-sm font-light"
            href="#"
          >
            Privacy Policy
          </a>
          <a
            className="text-stone-400 hover:text-[#8c4b55] transition-opacity duration-300 font-body text-sm font-light"
            href="#"
          >
            Contact Support
          </a>
        </div>
        <p className="text-stone-400 font-body text-sm font-light">
          © 2024 OurMemories — Handcrafted for us.
        </p>
      </footer>
    </div>
  );
}