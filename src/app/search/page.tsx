import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function SearchResultsPage() {
  return (
    <>
      <Header />
      {/* Search Context Bar */}
      <section className="mt-20 bg-white border-b border-outline-variant/30 sticky top-20 z-40">
        <div className="max-w-[1280px] mx-auto px-6 py-4 flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-[300px] flex items-center gap-3 bg-surface-container rounded-xl px-4 py-3 border border-outline-variant/50 focus-within:border-primary focus-within:ring-1 ring-primary transition-all">
            <span className="material-symbols-outlined text-outline">location_on</span>
            <div className="flex flex-col">
              <span className="text-label-sm text-outline">Destination</span>
              <span className="font-label-md text-on-surface">Bali, Indonesia</span>
            </div>
            <div className="w-px h-8 bg-outline-variant mx-2"></div>
            <span className="material-symbols-outlined text-outline">calendar_today</span>
            <div className="flex flex-col">
              <span className="text-label-sm text-outline">Dates</span>
              <span className="font-label-md text-on-surface">Oct 12 - Oct 19</span>
            </div>
            <div className="w-px h-8 bg-outline-variant mx-2"></div>
            <span className="material-symbols-outlined text-outline">group</span>
            <div className="flex flex-col">
              <span className="text-label-sm text-outline">Guests</span>
              <span className="font-label-md text-on-surface">2 adults, 1 room</span>
            </div>
          </div>
          <button className="bg-primary text-on-primary px-8 py-3.5 rounded-xl font-label-md flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined">search</span>
            Search
          </button>
        </div>
      </section>

      <main className="max-w-[1280px] mx-auto px-6 py-8 flex gap-8">
        {/* Sidebar Filters */}
        <aside className="w-72 flex-shrink-0 hidden lg:block">
          {/* Map Card */}
          <div className="relative w-full h-32 rounded-xl overflow-hidden mb-8 shadow-sm group cursor-pointer border border-outline-variant/30">
            <img
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              alt="Stylized topographic map of Bali coastline"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRFJFHJlNu2dzWILmTUDPA_tJeRaw-f2wpFbATgu1PORKYx9tT1szRgpjdih4etG1et8NgdXQUogllThkOuDF-1FGOmQZr_RtjcUxFatuRKWdUYtpvLqz5GOqtU6xse5yW0irvC86t1ISRdHGdRF_VWbGllm9_sshiaGPQSISr6tMrxoJVcwYanhJFWG4jbNfXLeqFwLnoM1N5-Ta6NTJMIWBWKZyIWzQVbW6HPDea7FQWncAP0UUAj_rd45ODe2BvIDz_QVkG_6s"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <button className="bg-white text-on-surface px-4 py-2 rounded-lg font-label-md flex items-center gap-2 shadow-xl">
                <span className="material-symbols-outlined text-primary">map</span>
                View on Map
              </button>
            </div>
          </div>

          {/* Filter Groups */}
          <div className="space-y-8">
            <div>
              <h3 className="font-h3 text-on-surface mb-4">Price Range</h3>
              <input
                className="w-full accent-primary h-1 bg-surface-container-high rounded-full appearance-none cursor-pointer"
                type="range"
              />
              <div className="flex justify-between mt-3 text-label-sm text-outline">
                <span>$0</span>
                <span>$1,500+</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-h3 text-on-surface mb-4">Property Type</h3>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input className="w-5 h-5 rounded border-outline text-primary focus:ring-primary" type="checkbox" />
                <span className="text-body-sm group-hover:text-primary transition-colors">Resorts</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input defaultChecked className="w-5 h-5 rounded border-outline text-primary focus:ring-primary" type="checkbox" />
                <span className="text-body-sm group-hover:text-primary transition-colors">Villas</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input className="w-5 h-5 rounded border-outline text-primary focus:ring-primary" type="checkbox" />
                <span className="text-body-sm group-hover:text-primary transition-colors">Hotels</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input className="w-5 h-5 rounded border-outline text-primary focus:ring-primary" type="checkbox" />
                <span className="text-body-sm group-hover:text-primary transition-colors">Guesthouses</span>
              </label>
            </div>

            <div className="space-y-3">
              <h3 className="font-h3 text-on-surface mb-4">Star Rating</h3>
              <div className="flex flex-wrap gap-2">
                <button className="px-3 py-2 border border-outline-variant rounded-lg text-label-sm hover:border-primary hover:text-primary transition-all">3★</button>
                <button className="px-3 py-2 border border-outline-variant rounded-lg text-label-sm hover:border-primary hover:text-primary transition-all">4★</button>
                <button className="px-3 py-2 border border-primary bg-primary/5 text-primary rounded-lg text-label-sm font-bold">5★</button>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-h3 text-on-surface mb-4">Facilities</h3>
              <label className="flex items-center gap-3 cursor-pointer">
                <input className="w-5 h-5 rounded border-outline text-primary" type="checkbox" />
                <span className="text-body-sm">Free Wi-Fi</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input defaultChecked className="w-5 h-5 rounded border-outline text-primary" type="checkbox" />
                <span className="text-body-sm">Private Pool</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input className="w-5 h-5 rounded border-outline text-primary" type="checkbox" />
                <span className="text-body-sm">Spa & Wellness</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="font-h1 text-on-surface">245 properties in Bali</h1>
              <p className="text-body-sm text-outline">Oct 12 - Oct 19, 2 adults</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-label-sm text-outline">Sort by:</span>
              <button className="flex items-center gap-1 font-label-md text-on-surface-variant hover:text-primary">
                Recommended
                <span className="material-symbols-outlined text-lg">expand_more</span>
              </button>
            </div>
          </div>

          {/* Flash Deals Section */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              <h2 className="font-h2 text-on-surface">Flash Deals</h2>
              <span className="ml-auto text-label-md text-secondary uppercase tracking-widest animate-pulse">Ending Soon</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Mandala Sky */}
              <div className="group bg-white rounded-xl overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                <div className="relative h-48">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    alt="Luxury infinity pool at sunset overlooking lush tropical jungle"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPOku0IVQMvN6YrQ0goT3zynGQlk955hx4zSurMQ_2fR9y9Y6X7LcAZ56jNeZooW4zVEPSeSQxbLy72L9gl8mv19-EpcDhFqAdb8nAGqHqfOsIalIyluhGXw6CxbcWetgc53AloAb94o2EoWnH2ce0OTLwqRj3T7ZUNkAMWSNHKvJLx2p9RyyyXjj99aINFvH1JfqXE5bajH2MfkQgPqspL-9FKzHn2N-cGLrH9H4NQq281fJwXe1o0UW7ZiA--ZVPfdlXGNjcfYg"
                  />
                  <span className="absolute top-4 left-4 bg-secondary text-white px-3 py-1 rounded font-label-sm shadow-lg">40% OFF</span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-h3 text-on-surface mb-1">Mandala Sky</h3>
                  <div className="flex items-center gap-1 mb-3 text-primary">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-label-sm font-bold">4.9</span>
                    <span className="text-label-sm text-outline font-normal">(128 reviews)</span>
                  </div>
                  <div className="mt-auto flex items-end justify-between">
                    <div>
                      <span className="block text-label-sm text-outline line-through">$420</span>
                      <span className="text-h2 text-secondary">$252</span>
                      <span className="text-label-sm text-outline">/ night</span>
                    </div>
                    <button className="p-2 bg-primary/5 text-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Emerald Jungle */}
              <div className="group bg-white rounded-xl overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                <div className="relative h-48">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    alt="Modern bamboo architectural villa nestled in deep emerald rainforest"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlk7iBXPL6_tYywYfeZCOMQhhVztx1ve64IS9EsTSDCL_BfmC3uo_qEWE5K2mx0DQa9goDJs3-KWwX7GIx_P6vgr3TUfYUTEHGMd8NP_ZD9ZWhzqG7GtPbzIfTEDIZeszYuos-En2SwfvWgg-Rc5Nvt5lZrZXbHRWRyQS_4oF85bFZIJt8Q9L3fto3oQuNmC54Zu65TGj56PxyHub_4Nx2QcdiA7z6SfoUBES4RNtcvUOCRvVlrztNgQX_yM6eESWCU3Fp10fUM58"
                  />
                  <span className="absolute top-4 left-4 bg-secondary text-white px-3 py-1 rounded font-label-sm shadow-lg">35% OFF</span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-h3 text-on-surface mb-1">Emerald Jungle</h3>
                  <div className="flex items-center gap-1 mb-3 text-primary">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-label-sm font-bold">4.8</span>
                    <span className="text-label-sm text-outline font-normal">(94 reviews)</span>
                  </div>
                  <div className="mt-auto flex items-end justify-between">
                    <div>
                      <span className="block text-label-sm text-outline line-through">$380</span>
                      <span className="text-h2 text-secondary">$247</span>
                      <span className="text-label-sm text-outline">/ night</span>
                    </div>
                    <button className="p-2 bg-primary/5 text-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Seminyak Shores */}
              <div className="group bg-white rounded-xl overflow-hidden border border-outline-variant/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                <div className="relative h-48">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    alt="Upscale beachfront resort with white sand and palm trees"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPx1G-6Qhu5kRP_ciXzWFAYHZ7ij9eFhLzveKMbXbuQ0-8LIlymUCRPa4FN3Ft9Dy5_g0-6k1iN2g_UzCOUL80Z9uiZxoALVJiVQGn4YAUw739JW96xLewzYYr1Q-jWyory3Lrbpw_QSvYWqz14llWtjMsenacUvfqd6QGD_MS-m-N6XfOK4q6iC1xCDUkituXusunqrfz0KIZsFlGoFtuIiC8qpVv2hJ8hNEefbUr-ErnoCcrshbKDNrieQOifwm8Cpv939t0J6c"
                  />
                  <span className="absolute top-4 left-4 bg-secondary text-white px-3 py-1 rounded font-label-sm shadow-lg">25% OFF</span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-h3 text-on-surface mb-1">Seminyak Shores</h3>
                  <div className="flex items-center gap-1 mb-3 text-primary">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="text-label-sm font-bold">4.7</span>
                    <span className="text-label-sm text-outline font-normal">(210 reviews)</span>
                  </div>
                  <div className="mt-auto flex items-end justify-between">
                    <div>
                      <span className="block text-label-sm text-outline line-through">$290</span>
                      <span className="text-h2 text-secondary">$218</span>
                      <span className="text-label-sm text-outline">/ night</span>
                    </div>
                    <button className="p-2 bg-primary/5 text-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Regular Results */}
          <div className="space-y-6">
            {/* Result 1 */}
            <div className="group bg-white rounded-2xl p-4 border border-outline-variant/30 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-6">
              <div className="md:w-72 h-48 rounded-xl overflow-hidden flex-shrink-0">
                <img
                  className="w-full h-full object-cover"
                  alt="Boutique resort with circular stone plunge pool"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFf18yAeQzcC1AZ1QZeT-ELTCZD2go7PMgVecSkIeNLi4YNOzGn3IfoOuEUFUbnAjmTgGr9uZJjyMgtgQpTZO0wacSKbauRFelan9IhUZAnmVImuvltmTV95JcqyjmLEsMFnBmDYNrZjN8e9XGjTBt4Vvd_QeySay3Ay6iGb4cKAGHUOzWxT-ttGAOTwhT6FsHAv7I_FBz7VYKJdCwIQykH8AIJH0UivQ33CM1sxmS3e94OwMJNRS5tfGm_Po6A8AHSUjzHZXG3kI"
                />
              </div>
              <div className="flex-1 py-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 bg-surface-container-high text-on-surface-variant text-[10px] rounded font-bold uppercase tracking-wider">Top Rated</span>
                      <div className="flex text-primary">
                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      </div>
                    </div>
                    <h3 className="font-h2 text-on-surface group-hover:text-primary transition-colors">The Azure Serenity Resort</h3>
                    <p className="text-body-sm text-outline flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">location_on</span>
                      Uluwatu, Bali
                    </p>
                  </div>
                  <div className="bg-primary text-on-primary px-3 py-1 rounded-lg flex flex-col items-center">
                    <span className="font-bold text-lg">9.6</span>
                    <span className="text-[10px] uppercase font-bold opacity-80">Excellent</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-2 py-1 bg-surface-container rounded-md text-label-sm text-outline">Private Beach</span>
                  <span className="px-2 py-1 bg-surface-container rounded-md text-label-sm text-outline">All-inclusive</span>
                  <span className="px-2 py-1 bg-surface-container rounded-md text-label-sm text-outline">Spa</span>
                </div>
                <div className="flex items-end justify-between">
                  <div className="text-on-surface-variant font-body-sm">
                    <span className="text-primary font-bold">Free cancellation</span> • Pay at hotel
                  </div>
                  <div className="text-right">
                    <span className="text-h1 text-on-surface">$310</span>
                    <span className="text-label-sm text-outline block">Total $2,170 for 7 nights</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Result 2 */}
            <div className="group bg-white rounded-2xl p-4 border border-outline-variant/30 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-6">
              <div className="md:w-72 h-48 rounded-xl overflow-hidden flex-shrink-0">
                <img
                  className="w-full h-full object-cover"
                  alt="Minimalist white villa with large glass windows and private turquoise pool"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5DuVTFYFWlBUmhL73CbBxUrdu8V0dn75dRqp2fJfCc1Z51kUdL9qctzWnod-360eybbW1BWyGdCEF2FhpIKI2cRCz9QBAeGv68w2SO-CnpL-mmGUpdKxmkWfCtr6J2JpBqelLlc2ofUqyJVGG61QSSb6gboOboAKrXu4pVEI6cTD1X809t-OzAKvgdIYxEWsEatoDdzf38XEXnzfW5ZxeHwzx1dDMAOwfPRhaquiwRvRi5dKPTByHi818__qlcN4enVpBUiPSlTs"
                />
              </div>
              <div className="flex-1 py-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 bg-surface-container-high text-on-surface-variant text-[10px] rounded font-bold uppercase tracking-wider">Popular</span>
                      <div className="flex text-primary">
                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      </div>
                    </div>
                    <h3 className="font-h2 text-on-surface group-hover:text-primary transition-colors">Lumina Beach Villas</h3>
                    <p className="text-body-sm text-outline flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">location_on</span>
                      Canggu, Bali
                    </p>
                  </div>
                  <div className="bg-primary text-on-primary px-3 py-1 rounded-lg flex flex-col items-center">
                    <span className="font-bold text-lg">9.2</span>
                    <span className="text-[10px] uppercase font-bold opacity-80">Superb</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-2 py-1 bg-surface-container rounded-md text-label-sm text-outline">Surf Access</span>
                  <span className="px-2 py-1 bg-surface-container rounded-md text-label-sm text-outline">Kitchenette</span>
                  <span className="px-2 py-1 bg-surface-container rounded-md text-label-sm text-outline">Coworking Space</span>
                </div>
                <div className="flex items-end justify-between">
                  <div className="text-on-surface-variant font-body-sm">
                    Breakfast included • <span className="text-secondary font-bold">Only 2 villas left</span>
                  </div>
                  <div className="text-right">
                    <span className="text-h1 text-on-surface">$185</span>
                    <span className="text-label-sm text-outline block">Total $1,295 for 7 nights</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Result 3 */}
            <div className="group bg-white rounded-2xl p-4 border border-outline-variant/30 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-6">
              <div className="md:w-72 h-48 rounded-xl overflow-hidden flex-shrink-0">
                <img
                  className="w-full h-full object-cover"
                  alt="Traditional Balinese stone gate entrance surrounded by vibrant pink bougainvillea"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKHVffLv-T0ipnGUT93HKVFtcwOJb2RkxvyU32KYf8hNKKy6BLChcu0UyXdOBJI4NW3NDQHeQ0f73OWy3xmp-fBvwFP7bVLzGpS7rhVwlTtxJy74c2S6F3B7gRYEgxUinoCnYpQMMYg2fBK9vWfZ6HBZ2gf-tLbXr8FtY-A5eDMH3bgvu4EIjG6Du5HOLZac1ByPGuG7dddYbXwErYM8MWq2w1gNyb5Ima4mRCQ_XyXwPhmvhY_gcvg6ZhhCUvzh73DJ0eQDex90k"
                />
              </div>
              <div className="flex-1 py-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 bg-surface-container-high text-on-surface-variant text-[10px] rounded font-bold uppercase tracking-wider">Quiet Area</span>
                      <div className="flex text-primary">
                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      </div>
                    </div>
                    <h3 className="font-h2 text-on-surface group-hover:text-primary transition-colors">The Palms Sanctuary</h3>
                    <p className="text-body-sm text-outline flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">location_on</span>
                      Ubud, Bali
                    </p>
                  </div>
                  <div className="bg-primary text-on-primary px-3 py-1 rounded-lg flex flex-col items-center">
                    <span className="font-bold text-lg">8.9</span>
                    <span className="text-[10px] uppercase font-bold opacity-80">Great</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-2 py-1 bg-surface-container rounded-md text-label-sm text-outline">Yoga Deck</span>
                  <span className="px-2 py-1 bg-surface-container rounded-md text-label-sm text-outline">Organic Garden</span>
                  <span className="px-2 py-1 bg-surface-container rounded-md text-label-sm text-outline">Free Shuttle</span>
                </div>
                <div className="flex items-end justify-between">
                  <div className="text-on-surface-variant font-body-sm">
                    Sustainable Travel Level 3
                  </div>
                  <div className="text-right">
                    <span className="text-h1 text-on-surface">$142</span>
                    <span className="text-label-sm text-outline block">Total $994 for 7 nights</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination */}
          <div className="mt-12 flex items-center justify-center gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-outline hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-on-primary font-bold">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container transition-colors">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container transition-colors">3</button>
            <span className="px-2 text-outline">...</span>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container transition-colors">25</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-outline hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
