import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[640px] flex items-center justify-center">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover"
              alt="ultra-wide shot of a pristine tropical beach with white sand, turquoise water, and swaying palm trees under a bright midday sun"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA84j8hRjxPJq2oW9Sb68yRPHpc7BbikGY_QeG2HHtkmqeOFNnrm-JxaZn4WE8hpkmLC7__BjaurELYcUktcnI7xjK9jzR6JK-qlmD6i5C2RYxk0TPToeFNFw6kNCieLULyTAxcF3TDuvgUiQMsXoE7gPLX5aP3gQ83YHQidjQp5cdFd4r-5sI8kvhcnrR602NRL_pVxLQ2ljPLGk-vpw-8XDH-X4z6Rs4zuxVMCnDVq3Y1TLYR4mMdSr1JaHFtnU7VOxr0AKVgOO4"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/40"></div>
          </div>
          <div className="relative z-10 w-full max-w-4xl px-6 text-center">
            <h1 className="font-display text-display text-white mb-8 drop-shadow-lg">
              Discover your next escape
            </h1>
            {/* Search Bar */}
            <div className="bg-white p-2 rounded-xl shadow-2xl flex flex-col md:flex-row items-stretch gap-2">
              <div className="flex-1 flex items-center px-4 py-3 gap-3 border-r border-slate-100">
                <span className="material-symbols-outlined text-primary">location_on</span>
                <div className="text-left w-full">
                  <label className="block text-[10px] uppercase font-bold text-slate-400">
                    Destination
                  </label>
                  <input
                    className="w-full border-none p-0 focus:ring-0 text-on-surface font-semibold placeholder:text-slate-300 outline-none"
                    placeholder="Where to next?"
                    type="text"
                  />
                </div>
              </div>
              <div className="flex-1 flex items-center px-4 py-3 gap-3 border-r border-slate-100">
                <span className="material-symbols-outlined text-primary">calendar_month</span>
                <div className="text-left w-full">
                  <label className="block text-[10px] uppercase font-bold text-slate-400">
                    Dates
                  </label>
                  <input
                    className="w-full border-none p-0 focus:ring-0 text-on-surface font-semibold placeholder:text-slate-300 outline-none"
                    placeholder="Add dates"
                    type="text"
                  />
                </div>
              </div>
              <div className="flex-1 flex items-center px-4 py-3 gap-3 border-r border-slate-100">
                <span className="material-symbols-outlined text-primary">person</span>
                <div className="text-left w-full">
                  <label className="block text-[10px] uppercase font-bold text-slate-400">
                    Travelers
                  </label>
                  <input
                    className="w-full border-none p-0 focus:ring-0 text-on-surface font-semibold placeholder:text-slate-300 outline-none"
                    placeholder="2 Adults, 1 Room"
                    type="text"
                  />
                </div>
              </div>
              <button className="bg-primary text-white px-10 py-4 rounded-lg font-label-md hover:bg-primary-container transition-colors active:scale-95 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">search</span>
                Search
              </button>
            </div>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="max-w-[1280px] mx-auto px-6 -mt-16 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            <div className="bg-white p-md rounded-xl shadow-lg flex items-center gap-4 border border-slate-50">
              <div className="bg-primary/10 p-3 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">verified</span>
              </div>
              <div>
                <h3 className="font-h3 text-h3">Best Price Guarantee</h3>
                <p className="text-body-sm text-on-surface-variant">
                  We match any lower price found online.
                </p>
              </div>
            </div>
            <div className="bg-white p-md rounded-xl shadow-lg flex items-center gap-4 border border-slate-50">
              <div className="bg-primary/10 p-3 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">support_agent</span>
              </div>
              <div>
                <h3 className="font-h3 text-h3">24/7 Global Support</h3>
                <p className="text-body-sm text-on-surface-variant">
                  Expert assistance anytime, anywhere.
                </p>
              </div>
            </div>
            <div className="bg-white p-md rounded-xl shadow-lg flex items-center gap-4 border border-slate-50">
              <div className="bg-primary/10 p-3 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">event_available</span>
              </div>
              <div>
                <h3 className="font-h3 text-h3">Flexible Booking</h3>
                <p className="text-body-sm text-on-surface-variant">
                  Easy cancellations on most properties.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Trending Destinations */}
        <section className="max-w-[1280px] mx-auto px-6 py-xl">
          <div className="flex items-end justify-between mb-lg">
            <div>
              <span className="text-primary font-bold tracking-widest uppercase text-xs mb-2 block">
                Top Picks
              </span>
              <h2 className="font-h1 text-h1">Trending Destinations</h2>
            </div>
            <Link
              href="#"
              className="text-primary font-semibold flex items-center gap-2 hover:underline"
            >
              View all destinations
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {/* Bangkok */}
            <div className="group cursor-pointer">
              <div className="relative h-80 rounded-xl overflow-hidden mb-4">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  alt="vibrant street view of bangkok at night"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-2p7Y9qO3FFJoN-S3Q1ehldVrvq8Frd6BxWfQZVLUBRG_NKaZ0Mq1SZni4USoDN7710GYnW5--ff3JeZf3yWIWjSRb3f7sJYS7Y3jyrinZ3TlJHHkmiFiXzhS-LRabIefYlXVdMEEyJbxCJNuh0qazdq4E7OLnG6KpIsghWODSdUBrBPxDN51MugZGfmySH_HHSNPjV0Z75xQ6EsyYs7jf4XpPTogo-3xVmAotGNNu4XbhSLzO0xkLWc6rVj-vGxQFDzRaY3u4rg"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-label-sm">
                    Highly Rated
                  </span>
                </div>
              </div>
              <h3 className="font-h3 text-h3 mb-1">Bangkok</h3>
              <p className="text-body-sm text-on-surface-variant mb-2">Thailand</p>
              <p className="font-bold text-primary">
                Starting from <span className="text-lg">$452</span>
              </p>
            </div>
            {/* Tokyo */}
            <div className="group cursor-pointer">
              <div className="relative h-80 rounded-xl overflow-hidden mb-4">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  alt="iconic tokyo skyline"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWpDi5FkXO_LfC7exVOdGR-aoYsw38TkTjPO3tgefkbtmrg9QcF-SQOJ9JouSPVyK9mlGMCX8fp1M62HCsLfLchP8YE69zRK0tlSN2B8YjdRR5m7G-_aBcqhU1UKnCZXhsWawx8hnkZdGm9jN1E-v88nzDG5zBNrd-zUm1Tjp3zIP6FNtgsSz23HvjKOCLAW5-wJi72O1c5zyTh_IcssWzb1cWvTPZVy9cjrQ7rVSZx4ggojMHw8I19Jp61mztb3k8LkIQPQcdH5w"
                />
              </div>
              <h3 className="font-h3 text-h3 mb-1">Tokyo</h3>
              <p className="text-body-sm text-on-surface-variant mb-2">Japan</p>
              <p className="font-bold text-primary">
                Starting from <span className="text-lg">$890</span>
              </p>
            </div>
            {/* Paris */}
            <div className="group cursor-pointer">
              <div className="relative h-80 rounded-xl overflow-hidden mb-4">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  alt="romantic parisian street cafe"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5L947mfSuT55Ed4B-aUv0vEVG1UzhvCHot5aXPA4Fb9MXNKwrFgW1v9XKg9uEruGYzI8L2_4vWoOXKQN1KW8wyZmEnmkK4PH8OH7g6I_4p-bet7pbbW9SyXXDW5VV3Oxpx7Q4aeAgI2B0rComrf2SgJ4MzXFIdJBM7NkSG_WncRwC5JHDOi-uB0ELNzrKe1MO4H2OSFyteYrhyvaGVR4YXx9abhQPCsMTMQH8W9LfoFzdp4njLHdKYPS8O0oRU8rTdd2LjudPYUs"
                />
              </div>
              <h3 className="font-h3 text-h3 mb-1">Paris</h3>
              <p className="text-body-sm text-on-surface-variant mb-2">France</p>
              <p className="font-bold text-primary">
                Starting from <span className="text-lg">$1,020</span>
              </p>
            </div>
            {/* London */}
            <div className="group cursor-pointer">
              <div className="relative h-80 rounded-xl overflow-hidden mb-4">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  alt="classic london view"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgL-PFNl8ZlcWN33rBFxcDGrjv2IisU0MQdZKLPsRL2tX-QvSBPJnNApiYoSVB7FbjIpsExUEd3FKqEfWi5TzXl6R6dl832m60DdAjEMg7OGvuFOn0weeF-_21p-3Ybd6ZlVLbR-sOVdBOoHdIJy6uPq_ti3JQOIbVbi8pQUgg37yY-9hQvvRQ9_j7cUAoi4tKrEqqMUY-Fcl8WHk0gZT3NP3DWa2RGWakUdHuqU1UCr-pzbo86pRzH1l-es2QoNLGXXqOBI90_XE"
                />
              </div>
              <h3 className="font-h3 text-h3 mb-1">London</h3>
              <p className="text-body-sm text-on-surface-variant mb-2">United Kingdom</p>
              <p className="font-bold text-primary">
                Starting from <span className="text-lg">$945</span>
              </p>
            </div>
          </div>
        </section>

        {/* Summer Sales Banner */}
        <section className="max-w-[1280px] mx-auto px-6 mb-xl">
          <div className="bg-secondary-container rounded-3xl overflow-hidden flex flex-col md:flex-row items-center relative">
            <div className="p-lg md:p-xl z-10 flex-1">
              <span className="bg-white text-secondary font-bold px-4 py-1 rounded-full text-label-sm mb-6 inline-block">
                Flash Sale
              </span>
              <h2 className="font-display text-4xl text-on-secondary-container mb-4">
                Summer Vibes Only:<br />Up to 40% OFF
              </h2>
              <p className="text-body-lg text-on-secondary-container/80 mb-8 max-w-md">
                Book your dream summer getaway before July 31st and enjoy massive discounts on luxury stays worldwide.
              </p>
              <button className="bg-secondary text-on-secondary px-8 py-4 rounded-lg font-label-md hover:opacity-90 transition-all active:scale-95">
                Explore Summer Deals
              </button>
            </div>
            <div className="w-full md:w-1/2 h-64 md:h-full relative min-h-[400px]">
              <img
                className="w-full h-full object-cover"
                alt="luxurious infinity pool"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrxsbkRKOUtkS6fhdUZyV2V3p_X1mma162m9-u-Qtz9tT3S5vvxeJetI4ejZSVg62awFae501pU9ljkZK8gmmzspKBzFiFr4qkz6QOV-LQaA5Y2GzPx0gsWrVIXBl7igM5VA6zaXTqk9ttf6SJb7hvEw5Iu4IzOt4mgEIprYIbrmtPToy49W6ELdd-yEkwwZqd5fmOfpVFTrMJmDMlIwBk-fqYJ6mYtHZ_K7OoaCFpMtMXkdfyzRDDp8-kj9EWm-uGb-3Yxkhdx_c"
              />
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="bg-surface-container py-xl">
          <div className="max-w-[1280px] mx-auto px-6 text-center">
            <div className="max-w-2xl mx-auto">
              <span className="material-symbols-outlined text-5xl text-primary mb-6">
                mail
              </span>
              <h2 className="font-h1 text-h1 mb-4">Travel Inspiration in Your Inbox</h2>
              <p className="text-body-lg text-on-surface-variant mb-10">
                Join our community of 1M+ travelers and receive exclusive deals and expert travel tips every Tuesday.
              </p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                <input
                  className="flex-1 rounded-xl border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary px-6 py-4 text-body-md shadow-sm outline-none"
                  placeholder="Your email address"
                  type="email"
                />
                <button
                  className="bg-primary text-on-primary px-8 py-4 rounded-xl font-label-md hover:opacity-90 transition-all whitespace-nowrap"
                  type="button"
                >
                  Subscribe Now
                </button>
              </form>
              <p className="text-label-sm text-on-surface-variant mt-6">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
