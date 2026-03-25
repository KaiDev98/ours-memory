export default function OurStory() {
  return (
    <div className="bg-background text-on-background font-body selection:bg-primary-container selection:text-on-primary-container">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full flex justify-between items-center px-8 py-6 max-w-7xl mx-auto z-50 bg-stone-50/70 dark:bg-stone-900/70 backdrop-blur-xl">
        <div className="text-2xl font-serif italic text-rose-900 dark:text-rose-200">
          OurMemories
        </div>
        <div className="hidden md:flex items-center space-x-12 font-serif font-light tracking-tight text-stone-800 dark:text-stone-100">
          <a
            className="text-stone-500 dark:text-stone-400 hover:text-rose-700 transition-colors"
            href="#"
          >
            Timeline
          </a>
          <a
            className="text-rose-800 dark:text-rose-300 border-b border-rose-800/30 pb-1"
            href="#"
          >
            Our Story
          </a>
          <a
            className="text-stone-500 dark:text-stone-400 hover:text-rose-700 transition-colors"
            href="#"
          >
            Gallery
          </a>
        </div>
        <div className="flex items-center space-x-6 text-rose-800 dark:text-rose-300">
          <span className="material-symbols-outlined cursor-pointer hover:text-rose-900 transition-all duration-300 scale-95 ease-in-out">
            favorite
          </span>
          <span className="material-symbols-outlined cursor-pointer hover:text-rose-900 transition-all duration-300 scale-95 ease-in-out">
            settings
          </span>
          <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-primary-container">
            <img
              alt="Couple's shared profile"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBexVehbVlVxcXgUr-rG54uEHTpcZxJUhDM8dqIfUnYaAFq_Z7RQ1CpMFw6TCSRaO5eX3YJXfyJPhcvAXPWmRI0sAcJt9uvfkNvM65snvpTCkQFqkcpeN54u_7zv_MOKUHFOb2aGrDew25JrPuZRSW9gXBkzy_AqGwcwPqVVCjI6Rye1TuzjJuoAEyElUeL48gnlaa7z8ZwFhtDWa8NBJZezFupcrFMxcqsax5VfxWxqKhQVh4IfvO6hP2tfqaDf5NAJn1iGxe0da2I"
            />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Hero background"
            className="w-full h-full object-cover opacity-60 scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuADH90w95LZVNRUwaP_4qDVvvCqzhsZNujXcvWsuigfNjsWQx6ZcQTYe-6PMxdzl92zO3MKxy_5CcsLNKpPEGvUlN6PySU_zzlZ1is-mXLhoaBuf0mgA_W0YWEVM5kyeLzvMQaiBeEqGfq5YXr3CjBEfVQ96t4xsgqPSH9cTjbIWf5J0g6vrfg2sFQvyvGy_Ex7AiL5b8-DLJx298ZpyqSbB26_QSQ20P5QBagrjqkP23I089DnMMuraqfKmpNqVgnMBuhrxve63HtU"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span className="font-label uppercase tracking-[0.3em] text-primary text-sm mb-6 block">
            Kisah Abadi Kita
          </span>
          <h1 className="font-headline text-6xl md:text-8xl text-on-surface font-light leading-tight italic mb-8">
            Our Story
          </h1>
          <p className="text-lg md:text-xl text-on-surface-variant font-body max-w-2xl mx-auto leading-relaxed">
            A digital heirloom documenting the whispers of our hearts and the milestones that built
            our forever.
          </p>
          <div className="mt-12 flex justify-center space-x-4">
            <button className="bg-primary text-on-primary px-8 py-4 rounded-xl font-medium flex items-center gap-2 hover:bg-on-tertiary-container transition-all shadow-lg shadow-primary/10">
              Explore Timeline
              <span className="material-symbols-outlined">arrow_downward</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-24 space-y-40">
        {/* Narrative Timeline */}
        <section className="relative">
          <div className="text-center mb-24">
            <h2 className="font-headline text-4xl text-on-surface mb-4">Milestone Moments</h2>
            <div className="w-24 h-px bg-primary/30 mx-auto" />
          </div>
          <div className="relative">
            {/* Vertical Timeline Line */}
            <div className="absolute left-1/2 -translate-x-1/2 h-full w-px bg-gradient-to-b from-primary/0 via-primary/40 to-primary/0" />
            <div className="space-y-32">
              {/* Milestone 1: Right */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-12 group">
                <div className="w-full md:w-1/2 flex justify-end md:pr-16 text-right order-2 md:order-1">
                  <div className="max-w-md">
                    <span className="font-label text-xs uppercase tracking-widest text-primary mb-2 block">
                      14 Februari 2023
                    </span>
                    <h3 className="font-headline text-2xl text-on-surface mb-4">
                      Pertemuan Pertama
                    </h3>
                    <p className="text-on-surface-variant leading-relaxed">
                      In that small coffee shop on the corner of the street, everything changed. A
                      spilled latte and a shared laugh that lasted until the sun went down.
                    </p>
                  </div>
                </div>
                <div className="relative z-10 flex items-center justify-center order-1 md:order-2">
                  <div className="w-4 h-4 rounded-full bg-tertiary shadow-[0_0_15px_rgba(175,43,62,0.4)]" />
                </div>
                <div className="w-full md:w-1/2 md:pl-16 order-3">
                  <div className="rounded-lg overflow-hidden p-2 bg-surface-container-lowest shadow-xl max-w-xs rotate-2 transition-transform group-hover:rotate-0">
                    <img
                      alt="Coffee shop"
                      className="rounded-md"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBk6wjAGdnsQWLKjymv1lupcMCfFLqI69Ul8wnub7s7O1gh5vpobghukqAUGFj3uIyI_jgkyrJ4QajvlXzfc8Rh_tFX7OaTN35yudReTLCJb-B8IsycspF8Jx6LkwJgGwzn2hjnpNLBV1l44q2lNWzVZbHGz02Do2WlEzyT6S8XmJvEAF2JPjHD9JCPhoUre75udwZPLJ-_RIEzHu4tPskOtRlv4LCvZlN13N3nlB1bRo6aCPZ9QVYnqXa3IunK_o4x2P8YLIPKTKVq"
                    />
                  </div>
                </div>
              </div>

              {/* Milestone 2: Left */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-12 group">
                <div className="w-full md:w-1/2 flex justify-end md:pr-16 order-1">
                  <div className="rounded-lg overflow-hidden p-2 bg-surface-container-lowest shadow-xl max-w-xs -rotate-2 transition-transform group-hover:rotate-0">
                    <img
                      alt="Starlit dinner"
                      className="rounded-md"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2z5b_u0mkM-qXkbzamOXmhwSWDeiKYVYXQHTgLTDQbPiQ2KBbfn2kJOyDPlZmePBw8yiWxg1cvEnCwggaotZViRrufxnVylx4t_62BWmfYIA-3esJ8B6O_b-WlyhWqdaCIs6KxG_aJyuY7Dk7RgaqNfWgbmxyVrRzxnIRf7vp25NUS9_J-X3qDpPVN4INyizOXQflV8mhOyNZ3tL--vFKfW1wX3wNJpA9zD3_ww494u4MY7t13lGrR2wgeww4FvavGNX2AXnPRcw0"
                    />
                  </div>
                </div>
                <div className="relative z-10 flex items-center justify-center order-2">
                  <div className="w-4 h-4 rounded-full bg-tertiary shadow-[0_0_15px_rgba(175,43,62,0.4)]" />
                </div>
                <div className="w-full md:w-1/2 md:pl-16 order-3">
                  <div className="max-w-md">
                    <span className="font-label text-xs uppercase tracking-widest text-primary mb-2 block">
                      21 Maret 2023
                    </span>
                    <h3 className="font-headline text-2xl text-on-surface mb-4">Kencan Pertama</h3>
                    <p className="text-on-surface-variant leading-relaxed">
                      Our first official date under the stars. The conversation flowed like wine, and
                      we realized this was more than just a fleeting moment.
                    </p>
                  </div>
                </div>
              </div>

              {/* Milestone 3: Right */}
              <div className="flex flex-col md:flex-row items-center justify-center gap-12 group">
                <div className="w-full md:w-1/2 flex justify-end md:pr-16 text-right order-2 md:order-1">
                  <div className="max-w-md">
                    <span className="font-label text-xs uppercase tracking-widest text-primary mb-2 block">
                      10 Agustus 2024
                    </span>
                    <h3 className="font-headline text-2xl text-on-surface mb-4">Lamaran</h3>
                    <p className="text-on-surface-variant leading-relaxed">
                      High up on the mountain peak, breathless from the hike and the view, I asked
                      the question that would define our lives forever. She said yes.
                    </p>
                  </div>
                </div>
                <div className="relative z-10 flex items-center justify-center order-1 md:order-2">
                  <div className="w-4 h-4 rounded-full bg-tertiary shadow-[0_0_15px_rgba(175,43,62,0.4)]" />
                </div>
                <div className="w-full md:w-1/2 md:pl-16 order-3">
                  <div className="rounded-lg overflow-hidden p-2 bg-surface-container-lowest shadow-xl max-w-xs rotate-1 transition-transform group-hover:rotate-0">
                    <img
                      alt="Proposal ring"
                      className="rounded-md"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuD16J7DeGNtxANYqsc7z1bel2p7buMgMo2bPTiWAJMEqUbApc-LcwSPxgcR-F9WKiBAtgVGzOuMSzrcJFD3G3uti6sqgnDJ6ckA4ex-9f3vSqmT2PhWbA20H4kWpPP-1AvZYYDFDqWpiPTdjhuH37kx3CuxfYYg6ixYAS9olZyGiVF1rdI6bLKB1NOyswyAk_GqVhRh-S8b1jcTTWGb1qPoSFz6SmlRI9tTFWy2WbOXcy_--oWqOm1kfvdWwye40q53galmcPYekDpa"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Love Letter Section */}
        <section className="bg-surface-container-low py-32 -mx-6 lg:-mx-12 px-6 lg:px-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-9xl">filter_vintage</span>
          </div>
          <div className="absolute bottom-0 left-0 p-12 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-9xl">local_florist</span>
          </div>
          <div className="max-w-3xl mx-auto bg-surface-container-lowest p-12 md:p-20 shadow-[0_20px_60px_rgba(140,75,85,0.05)] rounded-sm relative border border-outline-variant/10">
            <div className="absolute top-8 right-12 font-headline italic text-primary/40 text-sm">
              A Digital Heirloom
            </div>
            <h2 className="font-headline text-3xl text-primary text-center mb-12">
              From My Heart to Yours
            </h2>
            <div className="space-y-8 font-serif leading-loose text-on-surface-variant italic text-lg">
              <p>My Dearest,</p>
              <p>
                I looked through our photos today and realized how every single frame captures a
                piece of our souls. From the mundane Mondays to the grand adventures, your presence
                is the light that guides my path.
              </p>
              <p>
                Building this life with you feels like writing the most beautiful poem ever
                conceived. Every word is a memory, every stanza a year we&apos;ve spent growing
                together.
              </p>
              <p>
                Thank you for being my anchor, my storyteller, and my best friend.
              </p>
              <p className="pt-8">
                Always Yours,
                <br />
                <span className="text-primary font-bold not-italic font-headline">Him</span>
              </p>
            </div>
            <div className="mt-20 pt-12 border-t border-outline-variant/20 flex justify-center">
              <button className="flex items-center gap-2 text-primary font-label text-sm uppercase tracking-widest hover:text-tertiary transition-colors">
                <span className="material-symbols-outlined text-sm">edit</span>
                Add Your Response
              </button>
            </div>
          </div>
        </section>

        {/* Memory Map Section */}
        <section className="space-y-12">
          <div className="text-center">
            <h2 className="font-headline text-4xl text-on-surface mb-4">Our Geographic Heart</h2>
            <p className="text-on-surface-variant font-body">
              Mapping the places where our story took root.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Map Area */}
            <div className="lg:col-span-2 relative h-[500px] rounded-lg overflow-hidden shadow-2xl bg-surface-container-high">
              <img
                alt="Map Background"
                className="w-full h-full object-cover grayscale opacity-40 mix-blend-multiply"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzRhEIK5-rOIwHLPzil1eILZGzYEX5e5eBosT8ETSTRH6VW_dsdVabs5HyLQ3geBqTXM5gCd7flAvR5X-d-gvtwLkEoYZqANzZctpdK0Bx0-tmw184wc9v4x-Ie13_a_x6gqDSRc8LyAUDXTVXHaj8z1nKzwJKTRDrPDn44Y_ChBOEoUqvUCw6udtpzTSsKH7V5yvgn8AVxrakQr3G9SNepUvt8mDoSK_-c8ucXOA0RZEY3CylAt4iq220Baa7DC55lSbB_JCAH4L-"
              />
              {/* Decorative Pins */}
              <div className="absolute top-1/4 left-1/3 group">
                <div className="w-8 h-8 bg-tertiary/20 rounded-full flex items-center justify-center animate-pulse">
                  <div className="w-3 h-3 bg-tertiary rounded-full" />
                </div>
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-surface-container-lowest px-4 py-2 rounded-lg text-xs font-medium shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  The First I Love You
                </div>
              </div>
              <div className="absolute bottom-1/3 right-1/4 group">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center animate-pulse">
                  <div className="w-3 h-3 bg-primary rounded-full" />
                </div>
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-surface-container-lowest px-4 py-2 rounded-lg text-xs font-medium shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Our New Home
                </div>
              </div>
            </div>

            {/* Memory Cards Stack */}
            <div className="space-y-6">
              <div className="p-6 bg-surface-container-lowest rounded-lg shadow-sm flex items-start gap-4 hover:translate-x-2 transition-transform cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <h4 className="font-headline text-lg mb-1">Canggu, Bali</h4>
                  <p className="text-sm text-on-surface-variant line-clamp-2">
                    Where we learned to surf together and spent nights talking by the bonfire.
                  </p>
                </div>
              </div>
              <div className="p-6 bg-surface-container-lowest rounded-lg shadow-sm flex items-start gap-4 hover:translate-x-2 transition-transform cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    favorite
                  </span>
                </div>
                <div>
                  <h4 className="font-headline text-lg mb-1">Paris, France</h4>
                  <p className="text-sm text-on-surface-variant line-clamp-2">
                    A surprise weekend trip where the rain only made everything more romantic.
                  </p>
                </div>
              </div>
              <div className="p-6 bg-surface-container-low rounded-lg flex items-center justify-center border-2 border-dashed border-outline-variant/30 h-32 hover:bg-surface-container-high transition-colors cursor-pointer group">
                <span className="material-symbols-outlined text-primary/40 group-hover:scale-110 transition-transform">
                  add_location
                </span>
                <span className="ml-2 font-label text-xs uppercase tracking-widest text-primary/40">
                  Pin New Memory
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full flex flex-col items-center justify-center space-y-4 py-12 bg-stone-100 dark:bg-stone-950">
        <div className="font-serif italic text-rose-800 text-xl">OurMemories</div>
        <div className="flex space-x-8">
          <a
            className="font-sans uppercase text-[10px] tracking-widest opacity-60 text-stone-500 hover:opacity-100 transition-opacity"
            href="#"
          >
            Privacy
          </a>
          <a
            className="font-sans uppercase text-[10px] tracking-widest opacity-60 text-stone-500 hover:opacity-100 transition-opacity"
            href="#"
          >
            Our Journey
          </a>
          <a
            className="font-sans uppercase text-[10px] tracking-widest opacity-60 text-stone-500 hover:opacity-100 transition-opacity"
            href="#"
          >
            Support
          </a>
        </div>
        <p className="font-sans uppercase text-[10px] tracking-widest opacity-60 text-rose-900 dark:text-rose-100">
          © 2024 OurMemories. Crafted for a Lifetime.
        </p>
      </footer>

      {/* SideNavBar (Hidden on Mobile) */}
      <aside className="fixed left-0 top-0 hidden lg:flex flex-col h-full py-12 px-6 w-64 bg-stone-100 dark:bg-stone-950 shadow-[12px_0_40px_rgba(140,75,85,0.05)] z-40 transition-transform duration-500 ease-out">
        <div className="mb-12 text-center">
          <div className="w-20 h-20 mx-auto rounded-full bg-surface-container-low p-1 mb-4 ring-1 ring-primary/20">
            <img
              alt="Digital Heirloom Seal"
              className="w-full h-full object-cover rounded-full"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-G0bmx5e07zHNiMYGsn4xIrRfw4WTcpj1dwQm51s9x8NiK3siOo9qcRhlFKXRxS2HS_58D9qZz9NVlqtXx_oohbLrGyWqBDa8cLYAntMCDRbp5dwFzihUA8DLh8e7FYhPvv2pZZnd_k7oWH2UKthZqRQ4idlvSp4ak3RDwAD8xieRpse0RkrsocOgjQalrfPxMTg463rvf97DyoYu46QEghBC_jpKCWSzV_PyiYt_ziqO98i0HZdO0JqVlhCN6mMcQ3rN0YdRDNUC"
            />
          </div>
          <h2 className="font-serif font-bold text-rose-900 dark:text-rose-100 text-xl">
            Our Story
          </h2>
          <p className="text-stone-400 text-xs font-serif uppercase tracking-widest mt-1">
            Est. 2023
          </p>
        </div>
        <nav className="flex-1 space-y-4">
          <a
            className="flex items-center gap-4 py-3 px-4 rounded-full text-stone-400 dark:text-stone-500 hover:bg-rose-50/50 dark:hover:bg-rose-900/20 hover:text-rose-600 transition-all"
            href="#"
          >
            <span className="material-symbols-outlined">home</span>
            <span className="font-serif text-lg tracking-wide">Home</span>
          </a>
          <a
            className="flex items-center gap-4 py-3 px-4 rounded-full text-stone-400 dark:text-stone-500 hover:bg-rose-50/50 dark:hover:bg-rose-900/20 hover:text-rose-600 transition-all"
            href="#"
          >
            <span className="material-symbols-outlined">auto_stories</span>
            <span className="font-serif text-lg tracking-wide">Timeline</span>
          </a>
          <a
            className="flex items-center gap-4 py-3 px-4 rounded-full text-rose-900 dark:text-rose-200 font-semibold italic bg-rose-50/50"
            href="#"
          >
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              menu_book
            </span>
            <span className="font-serif text-lg tracking-wide">Narratives</span>
          </a>
          <a
            className="flex items-center gap-4 py-3 px-4 rounded-full text-stone-400 dark:text-stone-500 hover:bg-rose-50/50 dark:hover:bg-rose-900/20 hover:text-rose-600 transition-all"
            href="#"
          >
            <span className="material-symbols-outlined">photo_library</span>
            <span className="font-serif text-lg tracking-wide">Archives</span>
          </a>
        </nav>
        <button className="mt-auto bg-primary text-on-primary py-4 px-6 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-tertiary transition-colors shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined text-sm">add</span>
          Add Memory
        </button>
      </aside>
    </div>
  );
}
