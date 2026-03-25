export default function TimelineKenangan() {
  return (
    <div className="bg-surface text-on-surface">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full flex justify-between items-center px-8 py-4 max-w-none z-50 glass-nav shadow-[0_12px_40px_rgba(140,75,85,0.08)]">
        <div className="text-2xl font-serif italic text-tertiary">OurMemories</div>
        <div className="hidden md:flex items-center space-x-8">
          <a
            className="text-tertiary font-semibold border-b-2 border-tertiary pb-1 font-body text-sm tracking-wide"
            href="#"
          >
            Timeline
          </a>
          <a
            className="text-stone-500 font-medium hover:text-primary transition-colors duration-300 font-body text-sm tracking-wide"
            href="#"
          >
            Upload
          </a>
          <a
            className="text-stone-500 font-medium hover:text-primary transition-colors duration-300 font-body text-sm tracking-wide"
            href="#"
          >
            Our Story
          </a>
        </div>
        <div className="flex items-center space-x-4">
          <button className="text-stone-500 hover:text-primary transition-colors duration-300">
            <span className="material-symbols-outlined">favorite</span>
          </button>
          <button className="text-stone-500 hover:text-primary transition-colors duration-300">
            <span className="material-symbols-outlined">settings</span>
          </button>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-fixed">
            <img
              className="w-full h-full object-cover"
              alt="Profile"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpRnZUjmu0sEko3NsvAPQ5J9rMJaods3M--ayHlSGcjmXNAGfnLI_PcyRUNvUh7soXJ2o1M8u1nPeeYnGO3bfVc5IBGISebGmeJ-Iz5f5P2xFUZlxy7YvwaD-751juG13L_atMiy-jvrVngnkTosJUkJn6eqE0VfSt0OfgW-DIFa6OiebrtCD2R3Dt3lDw-oCvJt4aMDGa2k6OVbUZadHMMeuc4yVKTYhRoryr_HAJoLLWeVfsjgozKPBvrFwOPc97KtIMBYz40f2F"
            />
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-4 md:px-12 max-w-7xl mx-auto">
        {/* Hero / Header Section */}
        <header className="mb-16 mt-8 flex flex-col md:flex-row items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-label uppercase tracking-widest text-xs text-primary mb-4">
              Together since October 2023
            </p>
            <h1 className="text-5xl md:text-6xl text-on-surface leading-tight">
              Every second with you is a{" "}
              <span className="text-tertiary">cherished memory</span>.
            </h1>
          </div>
          <div className="hidden lg:block w-48 h-48 rounded-xl rotate-3 overflow-hidden shadow-xl mb-4">
            <img
              className="w-full h-full object-cover"
              alt="Hands interlocked"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9c32P8znz7BG06ARXdWC74C7EqpUq_5neal3VhnO-q1njj_kfOOq9wPva_ReUfrG_lSiMuPhwNngFMCzQPf7dh_EVySYcl4ig7D1wHtsFKI497S-8fR09zX42iqYlX-SU4zWU0jp1bVzUtURp-1TpbIjqVbxyWFGj1SivYxXTsDPG5j8Dm1m8KPDQb9tnMzf3ewBf2tbMkP8YGiFQf4czismiz_ddGLMxOeWT9wWncw8JvzYw2_Cye6iP9TbbuVlaS3fPJYEBFNI1"
            />
          </div>
        </header>

        {/* Most Cherished Moments (Bento Grid Style) */}
        <section className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-headline">Most Cherished Moments</h2>
            <a
              className="text-primary font-body text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all"
              href="#"
            >
              View Archive{" "}
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-[600px] md:h-[700px]">
            {/* Large Feature Card */}
            <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-lg bg-surface-container">
              <img
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt="Couple at beach sunset"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuApWMfoKz9pIV7XghYJTPe-_jvuoh2uFdgrRKTVpK12eP8oKuLe6saW8V6hckXk_klfsTbvb5GYg03OYwbhlsGh4TF04HAkJXwVtGzMopLhPRe_j_fPuh-lqW0ux9Dv0NVy0BoVqzjun7Be44E0SbElRM97GeJGTRr7HAdSOsUjPQtLF6MRAm0ucbsdHolJV5lwDu_8Gi3qCXBo2ZnN7QKXwDpMH0_sMM2Haam4LjH_DYB2sbcDF_2ApEjGfL4ujC-K3yaOXinr_hJb"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <span className="bg-primary/20 backdrop-blur-md text-white px-4 py-1 rounded-full text-xs font-label uppercase tracking-widest mb-4 inline-block">
                  The Big Trip
                </span>
                <h3 className="text-white text-3xl mb-2">Our First Sunset at the Coast</h3>
                <p className="text-white/80 font-body text-sm">October 14, 2023</p>
              </div>
            </div>

            {/* Secondary Cards */}
            <div className="md:col-span-2 md:row-span-1 relative group overflow-hidden rounded-lg bg-surface-container">
              <img
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt="Cafe scene"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBw0lWpPLDJjsYvge5BPgg91F6_WXt_fHJoVeSxYRFiuHcspsDOueYB30jn3zaj1mLzal_NPzdcghIGp5s1-9vGOz2fUaIEVgctaYp5XVWPpNYlAF3AGXx9jCoCCgz5JYw3ADyJRsR_Qj726c2j0wCqYePSY5qJ-LiMnS1NhqI3-L_L8Dtw8ZTpQehDWIJ4eh5FX38eqa4IgPHK7znR2Z4dWdE_PRKPSFothYu3WLZgYxTokUFheDfZ-HiZvonxvaDO913FcXuVcJUd"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-white text-xl mb-1">Morning Coffee Dates</h3>
                <p className="text-white/70 font-body text-xs">November 2, 2023</p>
              </div>
            </div>

            <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-lg bg-surface-container">
              <img
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt="Couple under cherry blossoms"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4eitARk0yQ5tHYChx6tg45tFjTb-ESOJwq-HC_LXTOGEfJpURHrBelHihibCNHP8_6xK30C4WyL2vLx4EjJLK1m8h5hmBdI_eJski6KnXNa1jz89vTMfaYZBSVR53ZXSyWso07YNAot0GUmeUv2_sMVPAVP2KdyD-XjqR6eATD7KA3y0iUMmUK1-TZnPdbSeSeIvNoDJQGvNWXSKK2_vyM1YUDj_wK-V3QFZmoqqlJ7-Bf657CaD5tpWE8JiFXHiOVpcnC0NXsSFQ"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span
                  className="material-symbols-outlined text-white text-4xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  favorite
                </span>
              </div>
            </div>

            <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-lg bg-surface-container">
              <img
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt="Love letter"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDco7XgPAnDSTTKJ67KLDYzB5XpDXvr7zWpBG1nyQMSXAy4QTQMi10UnG_sYutMZtoca9r4g0flbAFvJMdyPVffpbVM4b2vw_RRzm-zAsWouxNS1106YPqPyPF6PO7VksXPrZyHJwOHCQI_EbRqIHMPJXVa0soa9b-J9f9e2391iAR704YIBsHKiac7h8sg92QCQNHCLVlXBBXjfzUVXm5W2tRIvLXLh_Jh-boUllSJIG-DbyTYAWYyaOp0fIG09vlUqRKj3OXcAjyz"
              />
              <div className="absolute bottom-0 left-0 p-4">
                <p className="text-white font-body text-xs italic">
                  &ldquo;Forever yours...&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Memory Timeline Grid */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-headline">The Timeline</h2>
            <div className="h-[1px] flex-grow bg-primary-fixed" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* Memory Card 1 */}
            <div className="group">
              <div className="relative mb-4 bg-surface-container-lowest p-2 rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.03)] transform group-hover:-rotate-1 transition-transform duration-500">
                <div className="overflow-hidden rounded-md aspect-[4/5]">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    alt="Wine glasses candlelit dinner"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYCcvQdrOeNkHR9AzgaCW2fsgX8H33-30Jhmoz4ZQBh1ERAqj5BPprYEW2gcsR3emLDl1vHfPF1bx3KBFF-szP0k6xsOy_rUC_SYVxIwhW8dRlBBBtkctDghnbupZm6KCtW3TkwzFnVTEd1ALZNiWhEtiWHpeQQBwc48r6XBDTA5o-g1V6m01yRnb73lM14FYev0FBJVqjkJixzFxIkEoxoiSo1y0L67aJPBtRfloEodEPx-lWagWzWmjlBJomZjlTO8qcTGztYAOO"
                  />
                </div>
                <button className="absolute top-6 right-6 w-10 h-10 rounded-full glass-nav flex items-center justify-center text-tertiary shadow-lg group-hover:scale-110 transition-transform">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    favorite
                  </span>
                </button>
              </div>
              <div className="px-2">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-label text-[10px] uppercase tracking-tighter text-stone-400">
                    December 24, 2023
                  </p>
                  <span className="material-symbols-outlined text-stone-300 text-sm">push_pin</span>
                </div>
                <h4 className="font-headline text-lg mb-1 group-hover:text-tertiary transition-colors">
                  Christmas Eve Magic
                </h4>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  The city felt so quiet as we shared that bottle of wine under the stars.
                </p>
              </div>
            </div>

            {/* Memory Card 2 */}
            <div className="group lg:translate-y-12">
              <div className="relative mb-4 bg-surface-container-lowest p-2 rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.03)] transform group-hover:rotate-2 transition-transform duration-500">
                <div className="overflow-hidden rounded-md aspect-[4/5]">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    alt="Couple on mountain peak"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuANvbL-unvk0pJfhwQUGFeIzTzccWBDqCbtrPRzAJavgZ_mQXM9n3HYck797oTNQTATpmak1RlPMhfNOnuRF1-4MN77SJWYPjzB7MUhvD-XjbAsRubOhwiko2M3U5KXRWEBP18WnG406WMUf8Umj2iBSpUcU-jgiSVFEzJJ3UcYfmYwfyk0owjpcO7KHbzeM4VzxS8TmpTMHIvFL3sQ6ZZ4nyv27lxK5crItUX15Qu_sltREQjFaz221b3Sbh8jOWjLerCvM4cQWF4V"
                  />
                </div>
                <button className="absolute top-6 right-6 w-10 h-10 rounded-full glass-nav flex items-center justify-center text-stone-400 hover:text-tertiary shadow-lg group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
              </div>
              <div className="px-2">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-label text-[10px] uppercase tracking-tighter text-stone-400">
                    January 15, 2024
                  </p>
                  <span className="material-symbols-outlined text-stone-300 text-sm">videocam</span>
                </div>
                <h4 className="font-headline text-lg mb-1 group-hover:text-tertiary transition-colors">
                  Conquering Peaks
                </h4>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  Exhausted but happy. I&apos;d climb any mountain as long as you&apos;re with me.
                </p>
              </div>
            </div>

            {/* Memory Card 3 */}
            <div className="group">
              <div className="relative mb-4 bg-surface-container-lowest p-2 rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.03)] transform group-hover:-rotate-2 transition-transform duration-500">
                <div className="overflow-hidden rounded-md aspect-[4/5]">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    alt="Breakfast in bed"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDtGDx5suio8f5uObZmUtUsSr_qYCuaj4HZ0oZt5heLkERJ1-q9i0M9GqjnX_Nk_RfXq4VgNJmCK7rgZab3cN4SOc5k--7jJmfvETVU4e0xTPcLEHxLJ1Ac94zx5AN4WrQQeSX7FSVq7GNr52t0pVce_xR-4rc3trMmk_tosUrVI5XGo-BAwxAZpFZCyadYNnUG4HlLVB1saWl30MEnUaYNWVg65tQfN9fzRWx1ABhqc7xumjUJb8x31CdEm5JTXZev2k0Y6ZdPSZ2"
                  />
                </div>
                <button className="absolute top-6 right-6 w-10 h-10 rounded-full glass-nav flex items-center justify-center text-tertiary shadow-lg group-hover:scale-110 transition-transform">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    favorite
                  </span>
                </button>
              </div>
              <div className="px-2">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-label text-[10px] uppercase tracking-tighter text-stone-400">
                    February 14, 2024
                  </p>
                  <span className="material-symbols-outlined text-stone-300 text-sm">restaurant</span>
                </div>
                <h4 className="font-headline text-lg mb-1 group-hover:text-tertiary transition-colors">
                  Lazy Valentine&apos;s Morning
                </h4>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  Sometimes the best dates are the ones where we don&apos;t even leave the house.
                </p>
              </div>
            </div>

            {/* Memory Card 4 */}
            <div className="group lg:-translate-y-12">
              <div className="relative mb-4 bg-surface-container-lowest p-2 rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.03)] transform group-hover:rotate-1 transition-transform duration-500">
                <div className="overflow-hidden rounded-md aspect-[4/5]">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    alt="Beach accessories"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxgwHk4XlN63hJH9Pv4VHSy03PQiefdlyr7VYlyEDNUnoHhPFMUKNfc_iEl2N5qfpODLe54X35a7i1lOqoM04a9Q2hpam9969xckbi9xdCMpCmV1vB29rv8OoH22SuR7RbOQBBTLQmUZ1AXGbqtn8NsiZskP0vnUJ8uMbtlWa9xWKqTrqWTeV-j6ovjkdhVhTECo5rsd0Gl2Xkg0AB-xDe9Mgk0GLQ9wBJqd3JAGUK5-dA6NBVyQPH8-U54aPwkIde_4ps4hid62KZ"
                  />
                </div>
                <button className="absolute top-6 right-6 w-10 h-10 rounded-full glass-nav flex items-center justify-center text-stone-400 hover:text-tertiary shadow-lg group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
              </div>
              <div className="px-2">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-label text-[10px] uppercase tracking-tighter text-stone-400">
                    March 3, 2024
                  </p>
                  <span className="material-symbols-outlined text-stone-300 text-sm">beach_access</span>
                </div>
                <h4 className="font-headline text-lg mb-1 group-hover:text-tertiary transition-colors">
                  Vitamin Sea
                </h4>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  Finding serenity in the sound of the waves. Can&apos;t wait for our next trip.
                </p>
              </div>
            </div>

            {/* Memory Card 5 */}
            <div className="group">
              <div className="relative mb-4 bg-surface-container-lowest p-2 rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.03)] transform group-hover:-rotate-3 transition-transform duration-500">
                <div className="overflow-hidden rounded-md aspect-[4/5]">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    alt="Bicycles and wisteria"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUNx1hSaMq4CCOggscvzSXjQH3PH26x53mF3JWQSHJRrBYHg0eINxw2m8jmFXUzZpXOQohxZC9y-rUhDIQV6EwJcD86IvuijHpxziROozVMfw5qIZbUJQ83_2qglbYwNu1CDw7INCAEyrqIrCBLjpoaPvs9JMQYyt2oKu5q4kGigXRxITSXv62gaZmUkfqiTi7zbxEc8GCxgeGMcKb7KJfe3hol6dD1nWybSEIBkI2a7clZUGPS_RxuWJpmOrCHOje-SBAloUoe7mB"
                  />
                </div>
                <button className="absolute top-6 right-6 w-10 h-10 rounded-full glass-nav flex items-center justify-center text-stone-400 hover:text-tertiary shadow-lg group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
              </div>
              <div className="px-2">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-label text-[10px] uppercase tracking-tighter text-stone-400">
                    April 22, 2024
                  </p>
                  <span className="material-symbols-outlined text-stone-300 text-sm">directions_bike</span>
                </div>
                <h4 className="font-headline text-lg mb-1 group-hover:text-tertiary transition-colors">
                  Spring Rides
                </h4>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  The scent of jasmine was everywhere today. I love exploring with you.
                </p>
              </div>
            </div>

            {/* Memory Card 6 (Video Style Card) */}
            <div className="group lg:translate-y-12">
              <div className="relative mb-4 bg-surface-container-lowest p-2 rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.03)] transform group-hover:rotate-2 transition-transform duration-500">
                <div className="overflow-hidden rounded-md aspect-[4/5]">
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 blur-[1px]"
                    alt="Couple dancing in kitchen"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOss9CQEyIvmeOoUA2wqfXxX3ZyYG6czdT3CDQ9C0OYmokqLv9FdX7cxFKan2YwWq4lDeVpHbhyyPgwD76lswcAne0KvWRdrTBZlOacm4vdIZsP-1MSfjTLGxTY7lRZxQTblg4_0u4QTvaylhaFRFhKeSbwSGDyBwPM21Ypnt2W-oCwutNJLa80HoI9OPEbieoU9jO3EzIpzr21Xq-igXGnNcdxWcaQiQH2ULmDzY3-8_ixeAoTvEYAFluP3wZKequHyciEQzANDlr"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/40">
                      <span
                        className="material-symbols-outlined text-white text-3xl"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        play_arrow
                      </span>
                    </div>
                  </div>
                </div>
                <button className="absolute top-6 right-6 w-10 h-10 rounded-full glass-nav flex items-center justify-center text-tertiary shadow-lg group-hover:scale-110 transition-transform">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    favorite
                  </span>
                </button>
              </div>
              <div className="px-2">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-label text-[10px] uppercase tracking-tighter text-stone-400">
                    May 10, 2024
                  </p>
                  <span className="material-symbols-outlined text-stone-300 text-sm">auto_awesome</span>
                </div>
                <h4 className="font-headline text-lg mb-1 group-hover:text-tertiary transition-colors">
                  Kitchen Dancing
                </h4>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  Just a random Tuesday evening that turned into a party for two.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Aesthetic Quote Section */}
        <section className="py-20 text-center max-w-3xl mx-auto">
          <span className="material-symbols-outlined text-primary/30 text-6xl mb-6">
            format_quote
          </span>
          <h2 className="text-4xl md:text-5xl font-headline italic text-on-surface-variant leading-snug">
            &ldquo;We don&apos;t remember days, we remember moments.&rdquo;
          </h2>
          <p className="mt-8 font-label text-stone-400 tracking-[0.3em] uppercase text-xs">
            — Cesare Pavese
          </p>
        </section>
      </main>

      {/* FAB Button (Upload) */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="bg-primary text-on-primary w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform duration-200">
          <span className="material-symbols-outlined text-3xl">add</span>
        </button>
      </div>

      {/* Footer */}
      <footer className="w-full flex flex-col items-center justify-center space-y-4 px-4 py-12 border-t border-stone-100 bg-surface-bright">
        <div className="flex space-x-8 mb-4">
          <a
            className="text-stone-400 hover:text-primary transition-opacity font-body text-sm font-light"
            href="#"
          >
            Terms of Love
          </a>
          <a
            className="text-stone-400 hover:text-primary transition-opacity font-body text-sm font-light"
            href="#"
          >
            Privacy Policy
          </a>
          <a
            className="text-stone-400 hover:text-primary transition-opacity font-body text-sm font-light"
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
