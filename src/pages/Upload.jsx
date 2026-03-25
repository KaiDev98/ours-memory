export default function Upload() {
  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 w-full flex justify-between items-center px-8 py-4 max-w-none z-50 bg-[#fcf9f4]/70 dark:bg-stone-900/70 backdrop-blur-md shadow-[0_12px_40px_rgba(140,75,85,0.08)]">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-serif italic text-[#af2b3e] dark:text-[#ef9da9]">
            OurMemories
          </span>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a
            className="text-stone-500 dark:text-stone-400 font-medium hover:text-[#8c4b55] transition-colors duration-300"
            href="#"
          >
            Timeline
          </a>
          <a
            className="text-[#af2b3e] dark:text-[#ef9da9] font-semibold border-b-2 border-[#af2b3e] pb-1"
            href="#"
          >
            Upload
          </a>
          <a
            className="text-stone-500 dark:text-stone-400 font-medium hover:text-[#8c4b55] transition-colors duration-300"
            href="#"
          >
            Our Story
          </a>
        </div>
        <div className="flex items-center gap-4">
          <button className="material-symbols-outlined text-[#8c4b55] hover:scale-95 duration-200">
            favorite
          </button>
          <button className="material-symbols-outlined text-[#8c4b55] hover:scale-95 duration-200">
            settings
          </button>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
            <img
              alt="Couple's shared profile"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOUwGvL9eLgTLbHeet2LHqYeAfM9-8_1MCRr8L8SMRttB0OO3Zh4aA-lD2whrim3J6tRq_-MdILt3STo7ED7K1X6enhsndeYIYGHWetwXglx6rvVaLt4tb4d62-SXMwMO9NBpvdq3cbpfRNxq4M3WKKDIjIcQPM2JkptIP0Fg9pKOfTOcDIDTONH34OmecSytp7jDd07Q4cs17r23eOvCVLtXC2HfT8Lkg2voiaNgyW4nxRfkSJLs8VoWeNUc_Aodw8T7jfam-tdAV"
            />
          </div>
        </div>
      </nav>

      {/* Main Content Canvas */}
      <main className="pt-28 pb-20 px-4 md:px-8 max-w-6xl mx-auto min-h-screen">
        {/* Header Section */}
        <header className="mb-12 text-center md:text-left">
          <h1 className="font-headline text-4xl md:text-5xl text-on-surface mb-2">
            Preserve a <span className="font-serif-italic text-primary">Moment</span>
          </h1>
          <p className="text-on-surface-variant font-body max-w-xl">
            Every memory is a thread in our story. Add photos, videos, or a simple thought to our
            forever vault.
          </p>
        </header>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Upload Area */}
          <div className="lg:col-span-7 space-y-8">
            <div className="group relative bg-surface-container-low rounded-lg p-1 aspect-[4/3] flex items-center justify-center border-2 border-dashed border-outline-variant/50 hover:border-primary-container transition-colors duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />
              <div className="text-center p-8 relative z-10">
                <div className="w-20 h-20 bg-surface-container-lowest rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_8px_30px_rgba(140,75,85,0.06)] group-hover:scale-110 transition-transform duration-500">
                  <span className="material-symbols-outlined text-4xl text-primary">
                    cloud_upload
                  </span>
                </div>
                <h3 className="font-headline text-xl mb-2 text-on-surface">
                  Drag &amp; Drop Memories
                </h3>
                <p className="text-sm text-on-surface-variant mb-6 font-body uppercase tracking-widest">
                  Photos or Videos (up to 500MB)
                </p>
                <button className="bg-primary text-on-primary px-10 py-3 rounded-xl font-medium shadow-sm hover:shadow-lg hover:bg-on-primary-fixed-variant transition-all duration-300">
                  Select Files
                </button>
              </div>
            </div>

            {/* Preview Grid Placeholder */}
            <div className="grid grid-cols-3 gap-4">
              <div className="aspect-square bg-surface-container rounded-lg overflow-hidden flex items-center justify-center border border-outline-variant/20">
                <span className="material-symbols-outlined text-outline-variant">image</span>
              </div>
              <div className="aspect-square bg-surface-container rounded-lg overflow-hidden flex items-center justify-center border border-outline-variant/20">
                <span className="material-symbols-outlined text-outline-variant">image</span>
              </div>
              <div className="aspect-square bg-surface-container rounded-lg overflow-hidden flex items-center justify-center border border-outline-variant/20">
                <span className="material-symbols-outlined text-outline-variant">add</span>
              </div>
            </div>
          </div>

          {/* Right: Details Form */}
          <div className="lg:col-span-5 lg:mt-12">
            <div className="bg-surface-container-lowest p-8 md:p-10 rounded-lg shadow-[0_12px_40px_rgba(140,75,85,0.05)] space-y-8 relative">
              {/* Accent Decoration */}
              <div className="absolute -top-6 -right-6 w-24 h-24 opacity-10 pointer-events-none">
                <span className="material-symbols-outlined text-8xl text-primary">
                  auto_stories
                </span>
              </div>

              {/* Caption Input */}
              <div className="space-y-3">
                <label className="font-body text-xs uppercase tracking-widest text-on-surface-variant font-semibold">
                  The Story Behind It
                </label>
                <textarea
                  className="w-full bg-surface-container-high border-none rounded-md focus:ring-2 focus:ring-primary/20 p-4 font-body placeholder:text-stone-400 text-on-surface resize-none"
                  placeholder="Write down what happened... "
                  rows={4}
                />
              </div>

              {/* Meta Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Date Picker */}
                <div className="space-y-3">
                  <label className="font-body text-xs uppercase tracking-widest text-on-surface-variant font-semibold">
                    When was this?
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-sm">
                      calendar_today
                    </span>
                    <input
                      className="w-full bg-surface-container-high border-none rounded-md pl-10 py-3 text-sm font-medium text-on-surface focus:ring-2 focus:ring-primary/20"
                      type="text"
                      defaultValue="October 24, 2023"
                    />
                  </div>
                </div>

                {/* Privacy Toggle */}
                <div className="space-y-3">
                  <label className="font-body text-xs uppercase tracking-widest text-on-surface-variant font-semibold">
                    Privacy Setting
                  </label>
                  <div className="flex items-center justify-between bg-surface-container-high rounded-md px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="material-symbols-outlined text-sm text-primary"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        lock
                      </span>
                      <span className="text-sm font-medium">Private to us</span>
                    </div>
                    <button className="w-10 h-6 bg-primary rounded-full relative flex items-center px-1 transition-colors">
                      <div className="w-4 h-4 bg-white rounded-full translate-x-4 shadow-sm" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col gap-4">
                <button className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-4 rounded-xl font-semibold text-lg shadow-[0_8px_20px_rgba(140,75,85,0.2)] hover:scale-[1.01] transition-all duration-300">
                  Add to Timeline
                </button>
                <button className="w-full text-stone-400 font-label text-xs uppercase tracking-[0.2em] py-2 hover:text-primary transition-colors">
                  Discard Draft
                </button>
              </div>
            </div>

            {/* Secondary Visual Anchor */}
            <div className="mt-8 p-6 bg-primary-fixed/30 rounded-lg border-l-4 border-primary">
              <p className="italic text-on-primary-fixed text-sm font-serif">
                &ldquo;Memory is a way of holding on to the things you love, the things you are, the
                things you never want to lose.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full flex flex-col items-center justify-center space-y-4 px-4 py-12 border-t border-stone-100 bg-[#fcf9f4] dark:bg-stone-950">
        <div className="flex gap-8 mb-4">
          <a
            className="text-stone-400 text-sm font-light hover:text-[#8c4b55] transition-opacity"
            href="#"
          >
            Terms of Love
          </a>
          <a
            className="text-stone-400 text-sm font-light hover:text-[#8c4b55] transition-opacity"
            href="#"
          >
            Privacy Policy
          </a>
          <a
            className="text-stone-400 text-sm font-light hover:text-[#8c4b55] transition-opacity"
            href="#"
          >
            Contact Support
          </a>
        </div>
        <p className="text-stone-400 text-sm font-light">
          © 2024 OurMemories — Handcrafted for us.
        </p>
      </footer>

      {/* Side Navigation */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full w-20 flex-col items-center py-12 gap-8 z-40 bg-surface-container-low/50 backdrop-blur-sm border-r border-outline-variant/10">
        <div className="text-primary font-serif italic text-2xl -rotate-90 origin-center mb-8">
          OM
        </div>
        <a
          className="w-12 h-12 flex items-center justify-center text-stone-400 hover:text-primary transition-all"
          href="#"
        >
          <span className="material-symbols-outlined">home</span>
        </a>
        <a
          className="w-12 h-12 flex items-center justify-center text-stone-400 hover:text-primary transition-all"
          href="#"
        >
          <span className="material-symbols-outlined">auto_stories</span>
        </a>
        <a
          className="w-12 h-12 flex items-center justify-center bg-white shadow-sm rounded-full text-primary transition-all border border-primary-fixed"
          href="#"
        >
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            add
          </span>
        </a>
        <a
          className="w-12 h-12 flex items-center justify-center text-stone-400 hover:text-primary transition-all"
          href="#"
        >
          <span className="material-symbols-outlined">lock</span>
        </a>
        <div className="mt-auto">
          <a
            className="w-12 h-12 flex items-center justify-center text-stone-400 hover:text-error transition-all"
            href="#"
          >
            <span className="material-symbols-outlined">logout</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
