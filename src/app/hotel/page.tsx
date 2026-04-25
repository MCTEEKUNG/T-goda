import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function HotelDetailsPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-16 max-w-[1280px] mx-auto px-6">
        <section className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
          <div className="flex-1">
            <nav className="flex items-center gap-2 text-label-sm text-outline mb-3">
              <span>Greece</span>
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              <span>Crete</span>
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              <span className="text-on-surface">Elounda</span>
            </nav>
            <h1 className="font-h1 text-h1 text-on-surface mb-2">Grand Azure Resort & Spa</h1>
            <div className="flex items-center gap-4">
              <div className="flex text-amber-400">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              </div>
              <div className="flex items-center gap-1 text-on-surface-variant font-medium">
                <span className="material-symbols-outlined text-primary">location_on</span>
                <span>Plaka, Elounda, 72053, Crete, Greece</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-3">
            <div className="text-right">
              <p className="text-label-sm text-outline mb-1 uppercase tracking-wider">Prices starting from</p>
              <p className="text-display font-display text-primary leading-none">
                €542<span className="text-h3 font-h3 font-medium text-on-surface">/night</span>
              </p>
            </div>
            <button className="w-full md:w-auto px-8 py-4 bg-secondary text-on-secondary font-bold text-label-md rounded-lg shadow-lg hover:brightness-110 active:scale-95 transition-all">
              Book Now
            </button>
          </div>
        </section>

        <section className="grid grid-cols-[2fr_1fr_1fr] grid-rows-[240px_240px] gap-3 mb-12 overflow-hidden rounded-xl">
          <div className="row-span-2 relative">
            <img
              className="w-full h-full object-cover"
              alt="Wide angle shot of a luxury Mediterranean resort infinity pool"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBE6UHSLT09r67xYBaBIHaqsSDCk1G6eESmG-fs7kAx0RJlIfLCBkxdikFJb6bFVRbTv_VCHWdl5Qd9pSuMwXBurFFrD8GxrUoKbBwDyN1EVl7of7EHeapCMmE2yA30GVJS-lT7pF-9ak1sSsLr81EV4fZvOFV9DtsT19VLcZEl2RVsd7i2rDNBqjjaHF2fEzB0TWvZLvwJZ15XGCqePzxx_QRyoNkSgmhmSC2h7jovM2-pMk4ot5kgMNfyRJo3Qy4OLnBoxEZ9Ffk"
            />
          </div>
          <div className="relative">
            <img
              className="w-full h-full object-cover"
              alt="High-end hotel suite interior"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeRTVe0Hky05BvDTBdwzJXJWymK-ZD4gfh4mnn3CjKhtnug_3a35tfQPv6X8YsXx3VExyI5nJS521QIYNYeu5JZ3Mr50F19y3UQVKt3CBUulPH_0dkzya_DZbHPPIPalkGRHVyQUlrscjeWdHCYa8oCnxU2U14zujNx-hz_goWhVus93Pf0X0q-YHD0Lr3_TMRHyWhlxybOYhcDVtuhrd7VBzLLjY6P3gOu9cKizH5DYRzzMLKzpaYmsUNf1IduOSxZC-aZMLu-8s"
            />
          </div>
          <div className="relative">
            <img
              className="w-full h-full object-cover"
              alt="Soothing spa interior"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyg_wQeAdkyl8mWoiuf5xgh3mSdIm_OWBKXKQQeHLreBiBa-V8uyinQAkDJRv2FBmMMjUg1LVXLZhqBqgCNrifUSLuZij04RFtjczdFa4pupUhSh2w0s_qE7Zaz6Clk0aor7Xnbl_p2PFv9bDHWFzEcQAiI4fwa85FrADEsUHPjChu2L7ESQtVxsDBC32eo04mlXif4nf5O-REeGhbIABkp6g8IT2PxWnyxlKJhKUi_9hbRjmRoIuuQyjqwfXab7jzavx_k0dulqk"
            />
          </div>
          <div className="relative">
            <img
              className="w-full h-full object-cover"
              alt="A private beach club"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3oXn6TdZU6-MC7dugkR8XbNwk9M_niP2TCv-oqAAcy7_K8QxVQtNyGC08tXXWwIVL_vvsEYjEW0kMmvMjX5ZgvxmBnOv72APx1_78Wryp07MgxKoM7nl4XrJq7zOhzjeI7LZnOyd0VMwxX-IiHGoJZTUMaN-BqoOHep3hgpXCqbxVG-eWajD1ZxpJv6bq89_Tbv6K2ld3TJnqltVN6-E8oIbcnq44h9OC3vEpqx_Xiz-XLYGI8ULE5V7u3n8HTTD5EBWjPQ9Nad8"
            />
          </div>
          <div className="relative">
            <img
              className="w-full h-full object-cover"
              alt="Gourmet cocktail on a white marble table"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuADxx63ewxMU3CwzQ7v7DocwplD80lNRNSN91-ViIqIEsNbiiien9YC45-30zwH1JOdj01aYvFAOdWntsfQPnqAjkA7QzuZGkCFwJ2BPLCP2KlPlj4y8NacHcGFjOX-JhsA89nZyFpUR5S3ps3V1GicDbkJH6hr25kZJAHUXa5bHX7AdHTFVwBq4N58vP4KndVwEeXP1JK38-T5lEvBGaEUtvKdhoN4wFqOsldIGvVJcd8soC-Q-rYg3QDmmrk_nSVRv-8Prm9xib8"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer hover:bg-black/50 transition-all">
              <span className="text-white font-bold text-h3">+24 Photos</span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl p-md shadow-sm border border-slate-100 mb-8">
              <h2 className="font-h2 text-h2 mb-4">Overview</h2>
              <p className="font-body-md text-on-surface-variant leading-relaxed mb-6">
                Nestled on the sun-drenched hillsides of Elounda, the Grand Azure Resort & Spa offers an unparalleled sanctuary of luxury and tranquility. Every suite provides breathtaking, unobstructed views of the turquoise Aegean Sea and the historic Spinalonga Island. Our resort combines traditional Cretan hospitality with modern, minimalist design, creating an atmosphere of refined elegance.
              </p>
              <div className="border-t border-slate-100 pt-6">
                <h3 className="font-h3 text-h3 mb-4">Popular Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-surface rounded-lg border border-slate-100">
                    <span className="material-symbols-outlined text-primary">pool</span>
                    <span className="font-medium text-body-sm">Infinity Pool</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-surface rounded-lg border border-slate-100">
                    <span className="material-symbols-outlined text-primary">spa</span>
                    <span className="font-medium text-body-sm">Full-Service Spa</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-surface rounded-lg border border-slate-100">
                    <span className="material-symbols-outlined text-primary">restaurant</span>
                    <span className="font-medium text-body-sm">3 Fine Dining Outlets</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-surface rounded-lg border border-slate-100">
                    <span className="material-symbols-outlined text-primary">wifi</span>
                    <span className="font-medium text-body-sm">High-Speed Wi-Fi</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-surface rounded-lg border border-slate-100">
                    <span className="material-symbols-outlined text-primary">fitness_center</span>
                    <span className="font-medium text-body-sm">Fitness Center</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-surface rounded-lg border border-slate-100">
                    <span className="material-symbols-outlined text-primary">local_parking</span>
                    <span className="font-medium text-body-sm">Free Parking</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-md shadow-sm border border-slate-100">
              <h2 className="font-h2 text-h2 mb-6">Select Your Room</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="p-4 font-bold text-label-md text-on-surface">Room Type</th>
                      <th className="p-4 font-bold text-label-md text-on-surface text-center">Sleeps</th>
                      <th className="p-4 font-bold text-label-md text-on-surface">Options</th>
                      <th className="p-4 font-bold text-label-md text-on-surface">Price</th>
                      <th className="p-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-4">
                        <div className="font-bold text-primary mb-1">Presidential Sea Front Suite</div>
                        <div className="text-body-sm text-outline">120 m² • Private Pool • Terrace</div>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center gap-0.5">
                          <span className="material-symbols-outlined text-on-surface-variant">person</span>
                          <span className="material-symbols-outlined text-on-surface-variant">person</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-1 text-green-600 text-label-sm">
                            <span className="material-symbols-outlined text-sm">check_circle</span>
                            Free Breakfast
                          </div>
                          <div className="flex items-center gap-1 text-green-600 text-label-sm">
                            <span className="material-symbols-outlined text-sm">check_circle</span>
                            Free Cancellation
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-h3 text-on-surface">€1,250</div>
                        <div className="text-label-sm text-outline">Excl. taxes</div>
                      </td>
                      <td className="p-4 text-right">
                        <button className="px-6 py-2 bg-primary text-on-primary rounded-lg font-bold hover:bg-primary/90 transition-all">Select</button>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4">
                        <div className="font-bold text-primary mb-1">Junior Suite</div>
                        <div className="text-body-sm text-outline">65 m² • Sea View • Balcony</div>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center gap-0.5">
                          <span className="material-symbols-outlined text-on-surface-variant">person</span>
                          <span className="material-symbols-outlined text-on-surface-variant">person</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-1 text-green-600 text-label-sm">
                            <span className="material-symbols-outlined text-sm">check_circle</span>
                            Free Breakfast
                          </div>
                          <div className="text-outline text-label-sm line-through">Non-refundable</div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-h3 text-on-surface">€780</div>
                        <div className="text-label-sm text-outline">Excl. taxes</div>
                      </td>
                      <td className="p-4 text-right">
                        <button className="px-6 py-2 bg-primary text-on-primary rounded-lg font-bold hover:bg-primary/90 transition-all">Select</button>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4">
                        <div className="font-bold text-primary mb-1">Deluxe Garden View Room</div>
                        <div className="text-body-sm text-outline">45 m² • Garden View</div>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center gap-0.5">
                          <span className="material-symbols-outlined text-on-surface-variant">person</span>
                          <span className="material-symbols-outlined text-on-surface-variant">person</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-col gap-1">
                          <div className="text-outline text-label-sm">Room only</div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="font-bold text-h3 text-on-surface">€542</div>
                        <div className="text-label-sm text-outline">Excl. taxes</div>
                      </td>
                      <td className="p-4 text-right">
                        <button className="px-6 py-2 bg-primary text-on-primary rounded-lg font-bold hover:bg-primary/90 transition-all">Select</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="bg-primary rounded-xl p-6 text-on-primary shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-h2 font-h2 leading-none">9.2</p>
                  <p className="text-label-sm font-semibold opacity-90">Excellent</p>
                </div>
                <span className="material-symbols-outlined text-display opacity-40">verified</span>
              </div>
              <p className="text-body-sm mb-6 opacity-80 italic">&quot;Based on 1,428 verified guest reviews from the last 12 months.&quot;</p>
              <div className="space-y-3 border-t border-white/20 pt-4">
                <div>
                  <div className="flex justify-between text-label-sm mb-1">
                    <span>Cleanliness</span>
                    <span>9.6</span>
                  </div>
                  <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white w-[96%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-label-sm mb-1">
                    <span>Service</span>
                    <span>9.4</span>
                  </div>
                  <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white w-[94%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-label-sm mb-1">
                    <span>Location</span>
                    <span>9.1</span>
                  </div>
                  <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white w-[91%]"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm">
              <div className="p-6">
                <h3 className="font-h3 text-on-surface mb-4">Location</h3>
                <div className="relative rounded-lg overflow-hidden h-48 mb-4 group cursor-pointer">
                  <img
                    alt="Satellite view of Elounda, Crete"
                    className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-300"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBE6UHSLT09r67xYBaBIHaqsSDCk1G6eESmG-fs7kAx0RJlIfLCBkxdikFJb6bFVRbTv_VCHWdl5Qd9pSuMwXBurFFrD8GxrUoKbBwDyN1EVl7of7EHeapCMmE2yA30GVJS-lT7pF-9ak1sSsLr81EV4fZvOFV9DtsT19VLcZEl2RVsd7i2rDNBqjjaHF2fEzB0TWvZLvwJZ15XGCqePzxx_QRyoNkSgmhmSC2h7jovM2-pMk4ot5kgMNfyRJo3Qy4OLnBoxEZ9Ffk"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-primary text-on-primary p-2 rounded-full shadow-lg">
                      <span className="material-symbols-outlined">location_on</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-body-sm text-on-surface-variant font-medium">Plaka, Elounda, 72053, Crete<br/>~ 7.5 Km</p>
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-primary text-primary font-bold rounded-lg hover:bg-blue-50 transition-all text-label-md">
                    <span className="material-symbols-outlined text-[18px]">map</span>
                    View on Map
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <section className="mb-16">
          <h2 className="font-h2 text-h2 mb-8">Guest Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    alt="Portrait of Sophia Martinez"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBK2qmrkcw-wgvKHEphGGK4T8iOgKUmjeO2Sfdoj8xh0gNraCxTg6zqHjhd4SNhFc4T617LTLZ1GRg-yAVoOM59U6REGfaeTiYc7N0HJtk8bMDfd6eK6TXJiCB65MlhcbWWuChD1jlli_Nw_4ktwkbyAJK_VdjqK1Rldq5g82qWwDtDdX_0d7NAi9dvfwrCxmRNXxjGaiBiA4J7KadYIt94lztgbiknlXGx1vWIWFjQC49RXE4lqraPLRSZk-HPjPBxsmAoAh5EX60"
                  />
                </div>
                <div>
                  <p className="font-bold text-on-surface">Sophia Martinez</p>
                  <p className="text-label-sm text-outline">Reviewed June 2024</p>
                </div>
              </div>
              <div className="flex mb-3 items-center">
                <span className="text-primary font-bold mr-2">9.5/10</span>
                <div className="flex text-amber-400">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                </div>
              </div>
              <p className="text-body-sm text-on-surface-variant italic leading-relaxed">
                &quot;The most incredible service I&apos;ve ever experienced. The views from the Presidential Suite were breathtaking, and the breakfast spread was legendary. Will definitely be returning next summer!&quot;
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    alt="Portrait of James Wilson"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_c-pRnRWnxZDrk2hbxqD9C6_dDOTl_Qt-NPotbNU_cnGWDyhwGADJqREgqsDpjZ6Mp3fnx_V0utZP15U9amp1RcfTlseVhrIGhFszPkSLMCNXRQfy8QW68HhIfEfgm4qSvU2AZVEhJZCtvCGSpTgl5LkhPuc8XXZ0Em7RP5_hdXfu0J7UFWt9FcDTTYIWpyLTRg2AsEqdOlpHiVM4dSKFNZSyZlCJAuU8hW5bz-hbLj1Y7024aQYwJou530gbcITqKIcddFBuCCo"
                  />
                </div>
                <div>
                  <p className="font-bold text-on-surface">James Wilson</p>
                  <p className="text-label-sm text-outline">Reviewed May 2024</p>
                </div>
              </div>
              <div className="flex mb-3 items-center">
                <span className="text-primary font-bold mr-2">8.8/10</span>
                <div className="flex text-amber-400">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm">star</span>
                </div>
              </div>
              <p className="text-body-sm text-on-surface-variant italic leading-relaxed">
                &quot;Excellent spa treatments and the pool area is stunning. It was a bit busy during check-in, but the staff handled it with grace. The location is perfect for exploring local Elounda tavernas.&quot;
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    alt="Portrait of Anna Kowalski"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpLbTUXMG4d2PBzkbyjYzjBCUlIISmHEHBj2UQyToP3uNPBmsoBu1zX7-g6Om7g_ZgW5x9wUOEc06ONoDG4cvivSe9R4hj5UU-STVRjB733T-d5f38zZUEr-ckjjMeKFC6mJrSZIudlsUapPE1rnjSL8Wz7dhFvubYVkYAiA8boc4eS9PaeEbYDjmdatEjS29FCkPEQCaLHFLbSyWa99qBzXxGQYB6tYYr8QXDbV3i68Ml6R6czPF2sd9lW7H0nIAFrRFM6gnpX80"
                  />
                </div>
                <div>
                  <p className="font-bold text-on-surface">Anna Kowalski</p>
                  <p className="text-label-sm text-outline">Reviewed April 2024</p>
                </div>
              </div>
              <div className="flex mb-3 items-center">
                <span className="text-primary font-bold mr-2">9.2/10</span>
                <div className="flex text-amber-400">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                </div>
              </div>
              <p className="text-body-sm text-on-surface-variant italic leading-relaxed">
                &quot;A truly five-star experience. The attention to detail in the rooms is fantastic. The private beach is secluded and quiet, perfect for those looking for a peaceful getaway.&quot;
              </p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <button className="px-8 py-3 border border-primary text-primary font-bold rounded-lg hover:bg-blue-50 transition-all">
              Read All 1,428 Reviews
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
