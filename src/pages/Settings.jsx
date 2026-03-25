export default function Settings() {
  return (
    <div className="bg-surface text-on-surface selection:bg-primary-fixed">
      {/* Side Navigation (Desktop) */}
      <nav className="fixed left-0 top-0 h-full flex-col py-8 gap-4 bg-[#f6f3ee] dark:bg-stone-800 w-64 rounded-r-[3rem] z-50 hidden md:flex">
        <div className="px-8 mb-8">
          <h1 className="text-xl font-serif text-[#af2b3e]">Our Forever</h1>
          <p className="font-body uppercase tracking-widest text-[10px] text-stone-500">
            Est. 2023
          </p>
        </div>
        <div className="flex flex-col flex-1">
          <a
            className="flex items-center gap-3 text-stone-600 dark:text-stone-400 px-6 py-3 hover:bg-[#fcf9f4] dark:hover:bg-stone-700/50 rounded-full transition-all duration-300"
            href="#"
          >
            <span className="material-symbols-outlined">home</span>
            <span className="font-body uppercase tracking-widest text-xs">Home</span>
          </a>
          <a
            className="flex items-center gap-3 text-stone-600 dark:text-stone-400 px-6 py-3 hover:bg-[#fcf9f4] dark:hover:bg-stone-700/50 rounded-full transition-all duration-300"
            href="#"
          >
            <span className="material-symbols-outlined">auto_stories</span>
            <span className="font-body uppercase tracking-widest text-xs">Memories</span>
          </a>
          <a
            className="flex items-center gap-3 text-stone-600 dark:text-stone-400 px-6 py-3 hover:bg-[#fcf9f4] dark:hover:bg-stone-700/50 rounded-full transition-all duration-300"
            href="#"
          >
            <span className="material-symbols-outlined">lock</span>
            <span className="font-body uppercase tracking-widest text-xs">Vault</span>
          </a>
          <a
            className="flex items-center gap-3 bg-[#ffffff] dark:bg-stone-700 text-[#af2b3e] dark:text-[#ef9da9] rounded-full mx-4 shadow-sm px-6 py-3"
            href="#"
          >
            <span className="material-symbols-outlined">settings</span>
            <span className="font-body uppercase tracking-widest text-xs font-semibold">
              Settings
            </span>
          </a>
        </div>
        <div className="mt-auto px-4 space-y-2">
          <button className="w-full bg-primary text-on-primary py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 shadow-sm hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-sm">add</span>
            New Memory
          </button>
          <div className="pt-4 border-t border-stone-200 dark:border-stone-700">
            <a
              className="flex items-center gap-3 text-stone-500 px-6 py-2 hover:text-primary transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined">shield_person</span>
              <span className="text-xs uppercase tracking-widest">Privacy</span>
            </a>
            <a
              className="flex items-center gap-3 text-stone-500 px-6 py-2 hover:text-primary transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined">logout</span>
              <span className="text-xs uppercase tracking-widest">Logout</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="md:ml-64 min-h-screen px-6 py-12 md:px-16 md:py-20 lg:px-24">
        <header className="max-w-4xl mx-auto mb-16">
          <h2 className="font-serif italic text-4xl md:text-5xl text-primary mb-4">
            Settings &amp; Profile
          </h2>
          <p className="text-on-surface-variant font-body max-w-xl leading-relaxed">
            Customize your shared digital heirloom and manage how you preserve your most precious
            moments together.
          </p>
        </header>

        <section className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column - Profile */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-surface-container-lowest rounded-lg p-6 shadow-[0_12px_40px_rgba(140,75,85,0.06)] flex flex-col items-center text-center">
              <div className="relative w-32 h-32 mb-6">
                <img
                  alt="Shared Portrait"
                  className="w-full h-full object-cover rounded-full p-1 border-2 border-primary-container"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhR4dU2MygfA_aAOPptqWMALyR7LBq2UDpZVuF298XzGDztJTc2yCDgvH_wUfaiuNwnaU5dm3kSyajtFhHGZPhIgMq_AaLxW4TcizC0Xi5SThiPfnl_nTBKAtPPGaH9BKgwGtI1HrjMXxG9BdHZ9JG6Rurr1XXZS9N26WchE-A16MWqsYxp8rAnuANtrnlRJ4zx-sajrPSWjWAv7y7jfJGxKMdKumVakYj8W5JeRhArj_MiXdOh821GFCITBFRAJ-20JpNMr1UreTZ"
                />
                <button className="absolute bottom-0 right-0 bg-primary text-on-primary p-2 rounded-full shadow-md hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-sm">edit</span>
                </button>
              </div>
              <h3 className="font-serif text-xl text-on-surface">Alex &amp; Jordan</h3>
              <p className="text-sm text-stone-500 font-body mt-1">Our Forever Story</p>
            </div>
            <div className="bg-surface-container-low rounded-lg p-6 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-stone-500">Member Since</span>
                <span className="text-on-surface font-semibold">May 2023</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-stone-500">Memories Stored</span>
                <span className="text-on-surface font-semibold">1,248</span>
              </div>
            </div>
          </div>

          {/* Right Column - Settings */}
          <div className="lg:col-span-8 space-y-8">
            {/* Shared Details */}
            <div className="bg-surface-container-lowest rounded-lg p-8 shadow-[0_12px_40px_rgba(140,75,85,0.06)]">
              <div className="flex items-center gap-3 mb-8">
                <span
                  className="material-symbols-outlined text-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  favorite
                </span>
                <h4 className="font-serif text-2xl text-on-surface">Shared Details</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">
                    Our Names
                  </label>
                  <input
                    className="w-full bg-surface-container-high rounded-md px-4 py-3 border-none focus:ring-2 focus:ring-primary/40 text-on-surface font-body"
                    type="text"
                    defaultValue="Alex & Jordan"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">
                    Anniversary Date
                  </label>
                  <div className="relative">
                    <input
                      className="w-full bg-surface-container-high rounded-md px-4 py-3 border-none focus:ring-2 focus:ring-primary/40 text-on-surface font-body"
                      type="text"
                      defaultValue="September 14, 2020"
                    />
                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-stone-400">
                      calendar_today
                    </span>
                  </div>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-stone-500 font-bold">
                    Shared Bio
                  </label>
                  <textarea
                    className="w-full bg-surface-container-high rounded-md px-4 py-3 border-none focus:ring-2 focus:ring-primary/40 text-on-surface font-body"
                    rows={3}
                    defaultValue="Building a lifetime of small moments and grand adventures. Just us against the world."
                  />
                </div>
              </div>
            </div>

            {/* Privacy & Security */}
            <div className="bg-surface-container-lowest rounded-lg p-8 shadow-[0_12px_40px_rgba(140,75,85,0.06)]">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary">security</span>
                <h4 className="font-serif text-2xl text-on-surface">Privacy &amp; Security</h4>
              </div>
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-on-surface font-medium">Two-person access only</p>
                    <p className="text-sm text-stone-500">
                      Encryption ensures that only you and Jordan can view the memories stored in
                      this vault.
                    </p>
                  </div>
                  <div className="bg-primary/10 text-primary px-3 py-1 rounded-full flex items-center gap-1">
                    <span
                      className="material-symbols-outlined text-xs"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      verified
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider">Active</span>
                  </div>
                </div>
                <div className="h-px bg-surface-container-high" />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-on-surface font-medium">Private Link Sharing</p>
                    <p className="text-sm text-stone-500">
                      Allow temporary viewing links for family members.
                    </p>
                  </div>
                  <div className="relative inline-flex items-center cursor-pointer">
                    <div className="w-11 h-6 bg-stone-200 rounded-full" />
                    <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform" />
                  </div>
                </div>
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-surface-container-lowest rounded-lg p-8 shadow-[0_12px_40px_rgba(140,75,85,0.06)]">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary">notifications</span>
                <h4 className="font-serif text-2xl text-on-surface">Notifications</h4>
              </div>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-on-surface font-medium">New Memory Alerts</p>
                    <p className="text-sm text-stone-500">
                      Get notified immediately when Jordan uploads a new memory.
                    </p>
                  </div>
                  <div className="relative inline-flex items-center cursor-pointer">
                    <div className="w-11 h-6 bg-primary rounded-full" />
                    <div className="absolute right-1 top-1 bg-white w-4 h-4 rounded-full transition-transform" />
                  </div>
                </div>
                <div className="h-px bg-surface-container-high" />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-on-surface font-medium">Memory Milestones</p>
                    <p className="text-sm text-stone-500">
                      Weekly highlights and &ldquo;This day last year&rdquo; reminders.
                    </p>
                  </div>
                  <div className="relative inline-flex items-center cursor-pointer">
                    <div className="w-11 h-6 bg-primary rounded-full" />
                    <div className="absolute right-1 top-1 bg-white w-4 h-4 rounded-full transition-transform" />
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-4 pt-4">
              <button className="px-8 py-3 text-stone-500 font-medium hover:text-stone-800 transition-colors">
                Discard Changes
              </button>
              <button className="px-10 py-3 bg-primary text-on-primary rounded-xl font-medium shadow-md hover:opacity-90 transition-opacity">
                Save All Changes
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full flex flex-col items-center justify-center space-y-4 px-4 border-t border-stone-100 dark:border-stone-800 py-12 bg-[#fcf9f4] dark:bg-stone-950">
        <div className="flex flex-wrap justify-center gap-8 mb-4">
          <a
            className="text-stone-400 hover:text-[#8c4b55] transition-opacity opacity-80 hover:opacity-100 font-body text-sm font-light"
            href="#"
          >
            Terms of Love
          </a>
          <a
            className="text-stone-400 hover:text-[#8c4b55] transition-opacity opacity-80 hover:opacity-100 font-body text-sm font-light"
            href="#"
          >
            Privacy Policy
          </a>
          <a
            className="text-stone-400 hover:text-[#8c4b55] transition-opacity opacity-80 hover:opacity-100 font-body text-sm font-light"
            href="#"
          >
            Contact Support
          </a>
        </div>
        <p className="font-body text-sm font-light text-stone-400">
          © 2024 OurMemories — Handcrafted for us.
        </p>
      </footer>

      {/* Bottom NavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-[#fcf9f4]/70 backdrop-blur-md px-6 py-4 flex justify-between items-center z-50 shadow-[0_-12px_40px_rgba(140,75,85,0.08)]">
        <a className="text-stone-500 flex flex-col items-center gap-1" href="#">
          <span className="material-symbols-outlined">home</span>
          <span className="text-[10px] uppercase tracking-tighter">Home</span>
        </a>
        <a className="text-stone-500 flex flex-col items-center gap-1" href="#">
          <span className="material-symbols-outlined">auto_stories</span>
          <span className="text-[10px] uppercase tracking-tighter">Memories</span>
        </a>
        <div className="relative -top-8">
          <button className="bg-primary text-on-primary w-14 h-14 rounded-full shadow-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl">add</span>
          </button>
        </div>
        <a className="text-stone-500 flex flex-col items-center gap-1" href="#">
          <span className="material-symbols-outlined">lock</span>
          <span className="text-[10px] uppercase tracking-tighter">Vault</span>
        </a>
        <a className="text-[#af2b3e] flex flex-col items-center gap-1" href="#">
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            settings
          </span>
          <span className="text-[10px] uppercase tracking-tighter font-bold">Settings</span>
        </a>
      </nav>
    </div>
  );
}
