export default function Archives() {
  return (
    <div className="bg-background text-on-background font-body min-h-screen">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-[#fcf9f4]/70 dark:bg-stone-900/70 backdrop-blur-md shadow-sm shadow-[#8c4b55]/5">
        <div className="flex justify-between items-center px-6 py-4 w-full">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-headline italic text-[#8c4b55] dark:text-[#ef9da9]">
              OurMemories
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex gap-6">
              <a
                className="text-[#8c4b55]/60 dark:text-[#ef9da9]/60 hover:bg-[#f6f3ee] dark:hover:bg-stone-800 transition-colors px-3 py-1 rounded-full"
                href="#"
              >
                Home
              </a>
              <a
                className="text-[#af2b3e] dark:text-[#ef9da9] font-semibold hover:bg-[#f6f3ee] dark:hover:bg-stone-800 transition-colors px-3 py-1 rounded-full"
                href="#"
              >
                Archives
              </a>
              <a
                className="text-[#8c4b55]/60 dark:text-[#ef9da9]/60 hover:bg-[#f6f3ee] dark:hover:bg-stone-800 transition-colors px-3 py-1 rounded-full"
                href="#"
              >
                Journal
              </a>
              <a
                className="text-[#8c4b55]/60 dark:text-[#ef9da9]/60 hover:bg-[#f6f3ee] dark:hover:bg-stone-800 transition-colors px-3 py-1 rounded-full"
                href="#"
              >
                Settings
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <button className="material-symbols-outlined text-[#8c4b55] p-2 hover:bg-[#f6f3ee] rounded-full transition-colors">
              calendar_month
            </button>
            <button className="material-symbols-outlined text-[#8c4b55] p-2 hover:bg-[#f6f3ee] rounded-full transition-colors">
              filter_list
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
              <img
                alt="Partner profile picture"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwqeFev625SqMbPLQWJpzFf1baw8gp3IpvoLyAqZRU9WOmHpCkb92OIZF8z3JdRd1c1QdDjsj2ss2b9DDuwTbM8r2KXoRdiRBTfsf3za-l5vTud8Qxzq_8AUTV5C9sngVisi5nATwz-dcHga07J72M9to3XLwkHZ4Aa2vmIg35cnuSk-Uk60gq33egpGyvIMQJDvlggps05OczBd9g_DtWJ4qan0Q7vUkMHGED9Qf5bcMvy3AJ7yjrv0aF3E8a0prV2yUynxBij2F-"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto">
        {/* Header Section */}
        <section className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-5xl font-headline italic text-primary leading-tight tracking-tight mb-2">
                The Vault of Us
              </h1>
              <p className="text-secondary font-body max-w-md">
                Every stolen glance, every shared laugh, preserved forever in our digital heirloom.
              </p>
            </div>
            <button className="group flex items-center gap-3 bg-primary text-on-primary px-8 py-4 rounded-xl shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all duration-300">
              <span className="material-symbols-outlined">add_circle</span>
              <span className="font-label uppercase tracking-widest text-sm">Add Collection</span>
            </button>
          </div>
        </section>

        {/* Search & Filter Bar */}
        <section className="mb-16">
          <div className="flex flex-col md:flex-row gap-4 items-center bg-surface-container-low p-3 rounded-xl">
            <div className="relative w-full md:flex-1">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">
                search
              </span>
              <input
                className="w-full bg-surface-container-lowest border-none rounded-md py-3 pl-12 pr-4 focus:ring-2 focus:ring-primary/20 text-on-surface placeholder-outline/60 font-body"
                placeholder="Search your memories..."
                type="text"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
              <button className="px-6 py-2 bg-primary-container text-on-primary-container rounded-full font-label text-xs uppercase tracking-wider whitespace-nowrap">
                All
              </button>
              <button className="px-6 py-2 bg-surface-container-highest text-on-surface-variant rounded-full font-label text-xs uppercase tracking-wider whitespace-nowrap hover:bg-secondary-container transition-colors">
                Travel
              </button>
              <button className="px-6 py-2 bg-surface-container-highest text-on-surface-variant rounded-full font-label text-xs uppercase tracking-wider whitespace-nowrap hover:bg-secondary-container transition-colors">
                Date Nights
              </button>
              <button className="px-6 py-2 bg-surface-container-highest text-on-surface-variant rounded-full font-label text-xs uppercase tracking-wider whitespace-nowrap hover:bg-secondary-container transition-colors">
                Anniversaries
              </button>
            </div>
          </div>
        </section>

        {/* Bento Grid of Memory Collections */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group relative bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 asymmetric-grid-item">
            <div className="aspect-[4/5] overflow-hidden relative">
              <img
                alt="Winter Trip to Paris"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAP5hoxT7h8n0gUhYxPSqEKHNA_nL-IJLXOpz7rrHpLrMnaaejba5hTKpr3CVD2U8e0PPhCmoLlO4mG0FjXPZQcfBmTRTO_9ZrxpF4i-ibIqgvLodOGcKhlA4ChJardoba97vT411HR55oz1Jt2hxIuQ3T8mWyKbG20qeFIjjvtOAFSrTWjgQGwjLmvU-VGi4b-yZ8T9sEH6IV777f64E2Z3GZiTT2GEdjBnOEnqanyK-EX-UlOQz4rCi67ZyZJenv5eJic-JJtWcz-"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="font-label text-[10px] uppercase tracking-[0.2em] bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                  Travel
                </span>
                <h3 className="text-2xl font-headline italic mt-3">Winter Trip to Paris</h3>
                <div className="flex justify-between items-center mt-2 opacity-90 text-sm font-light">
                  <span>December 2023</span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">photo_library</span> 124
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group relative bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 asymmetric-grid-item">
            <div className="aspect-[4/5] overflow-hidden relative">
              <img
                alt="Our First Coffee"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5s7FVPxsPolXpUYkCk2Tg15kavKoKSSkUMwFwxdXW5tHetBGI8b7yQMybkmmrYMqZ89I-Qy2wX8Pc_2xLsVSGQ5WGMFdd7mtsEWA_Q7_ef6mLZmuL8G5YOFn9j72Y3clC4huyHBjkHB_C6NcLOF-qFpx-MgxiXQs4tHAZgbq388IkCcsWpXoSbvDQfsI6UTbR1E1weylcFl59oYeXJD4nXhS8AUIoXrLqssxi77fpCnXvuz1oUYbnPiI-pzSN6p7A_qltTN3WJ5QN"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#635d5a]/60 to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="font-label text-[10px] uppercase tracking-[0.2em] bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                  Date Nights
                </span>
                <h3 className="text-2xl font-headline italic mt-3">Our First Coffee</h3>
                <div className="flex justify-between items-center mt-2 opacity-90 text-sm font-light">
                  <span>May 2022</span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">photo_library</span> 12
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group relative bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 asymmetric-grid-item">
            <div className="aspect-[4/5] overflow-hidden relative">
              <img
                alt="Second Anniversary"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1XooBPazs19UYCWXzibtUin9yHfj9Qq8dnwtUEzm-rZuJa968hDiPPZhjg-2efP33YhadhBWTDQj8L7f5SGhivm7hDl6tFa3Z2iPdH9KRUOvZWfMiY4yq0IbjqiCtWyaq_5TAKYlSE4QD9RmFRUj2ZFM2Nal_fjWEcJMNWWfQwoEaBdqGauNYegJd8MsIex4dCgSvyIuyeOOfZKBxbO5TwkH-XxnxOdKEkCFGttyvcD6uEK2s-NKPvoH9W33LLkFLFoto0mkVNLL6"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-tertiary/60 to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="font-label text-[10px] uppercase tracking-[0.2em] bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                  Anniversaries
                </span>
                <h3 className="text-2xl font-headline italic mt-3">Second Anniversary</h3>
                <div className="flex justify-between items-center mt-2 opacity-90 text-sm font-light">
                  <span>June 2024</span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">photo_library</span> 85
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="group relative bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 asymmetric-grid-item">
            <div className="aspect-[4/5] overflow-hidden relative">
              <img
                alt="Sunsets in Bali"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgA0WxD8ape8-DfAikbY4k75N4O0HPN1aRubhYSX5RIQgJvY-FAF9gQ6OF7IuhKgrwkK5FXa_y36isRAAom8ZCPeJ0taNgBVv28NqrHETZQXEI5QFUA2nXp361-n9QiZmcWLlDW3VtrpMd2gsbChx84koFGMnD5nYsbSpUusy682Oqv-d9wi8G-WRzHIjwUzTN5_EWYA89i7HGjzjgMFtZl7VWYP1wfUevJ148xUHxYsxepFYrolp5SJ4nMysIivtqn7NQFGTRzGLU"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#8c4b55]/60 to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="font-label text-[10px] uppercase tracking-[0.2em] bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                  Travel
                </span>
                <h3 className="text-2xl font-headline italic mt-3">Sunsets in Bali</h3>
                <div className="flex justify-between items-center mt-2 opacity-90 text-sm font-light">
                  <span>August 2023</span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">photo_library</span> 210
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 5 */}
          <div className="group relative bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 asymmetric-grid-item">
            <div className="aspect-[4/5] overflow-hidden relative">
              <img
                alt="Rainy Movie Days"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6GBFhJDXggOubJxaXMVHti_Z9kjZmu0u5KAhFcchcKR1k_WCE2EuRKqShbnFIVSTgAjscHEBV0Fg1o9Wh_QRzxnJyl6Z9ltxcZQcKYPMkyFoLXsfJi963z6xX5xLd3eAjCIvfn0tcfOtSC0fBxM78wG_aaw0JFZgTKKZ8V5POCTWqZIcFAdAacWjW21P2tpXdNQrzhQKB1EtCa1VwzSMnRIuG0qDvvmvVFNKU0AW4jcGQFnHQ0Hx1wnd7sRoUcD1zGc9G9dlr-8p2"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="font-label text-[10px] uppercase tracking-[0.2em] bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                  Date Nights
                </span>
                <h3 className="text-2xl font-headline italic mt-3">Rainy Movie Days</h3>
                <div className="flex justify-between items-center mt-2 opacity-90 text-sm font-light">
                  <span>October 2023</span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">photo_library</span> 42
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 6 - Empty/Placeholder */}
          <div className="group relative bg-surface-container-low border-2 border-dashed border-primary/20 rounded-lg flex flex-col items-center justify-center p-12 text-center hover:bg-surface-container-high transition-all duration-300 asymmetric-grid-item">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-primary text-3xl">auto_stories</span>
            </div>
            <h3 className="text-xl font-headline italic text-primary">New Chapter</h3>
            <p className="text-secondary text-sm mt-2 max-w-[150px]">
              Ready to preserve another moment together?
            </p>
            <button className="mt-6 text-primary font-label text-[10px] uppercase tracking-widest border-b border-primary/40 pb-1">
              Start Recording
            </button>
          </div>
        </section>
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-[#fcf9f4]/70 dark:bg-stone-900/70 backdrop-blur-md rounded-t-[3rem] z-50 shadow-[0_-8px_30px_rgba(140,75,85,0.08)]">
        <a
          className="flex flex-col items-center justify-center text-[#8c4b55]/50 dark:text-[#ef9da9]/50 px-5 py-2 active:scale-90 transition-transform duration-300"
          href="#"
        >
          <span className="material-symbols-outlined">home</span>
          <span className="font-body text-[10px] uppercase tracking-widest mt-1">Home</span>
        </a>
        <a
          className="flex flex-col items-center justify-center bg-[#ef9da9]/20 dark:bg-[#8c4b55]/30 text-[#af2b3e] dark:text-[#ef9da9] rounded-full px-5 py-2 active:scale-90 transition-transform duration-300"
          href="#"
        >
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            auto_stories
          </span>
          <span className="font-body text-[10px] uppercase tracking-widest mt-1">Archives</span>
        </a>
        <a
          className="flex flex-col items-center justify-center text-[#8c4b55]/50 dark:text-[#ef9da9]/50 px-5 py-2 active:scale-90 transition-transform duration-300"
          href="#"
        >
          <span className="material-symbols-outlined">favorite</span>
          <span className="font-body text-[10px] uppercase tracking-widest mt-1">Journal</span>
        </a>
        <a
          className="flex flex-col items-center justify-center text-[#8c4b55]/50 dark:text-[#ef9da9]/50 px-5 py-2 active:scale-90 transition-transform duration-300"
          href="#"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="font-body text-[10px] uppercase tracking-widest mt-1">Settings</span>
        </a>
      </nav>

      {/* Floating Action Button (Mobile Only) */}
      <button className="md:hidden fixed bottom-24 right-6 w-14 h-14 bg-tertiary text-on-tertiary rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform z-40">
        <span className="material-symbols-outlined text-2xl">add</span>
      </button>
    </div>
  );
}
