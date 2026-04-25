import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 font-body-sm leading-relaxed mt-auto">
      <div className="max-w-[1280px] mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
        <div className="col-span-2">
          <div className="text-xl font-bold text-slate-900 mb-6 font-h1">T-Goda</div>
          <p className="text-slate-500 max-w-xs mb-6">
            Leading the way in global travel exploration since 2024. Your journey starts with a single click.
          </p>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-slate-400 hover:text-blue-600 cursor-pointer transition-colors">
              public
            </span>
            <span className="material-symbols-outlined text-slate-400 hover:text-blue-600 cursor-pointer transition-colors">
              share
            </span>
            <span className="material-symbols-outlined text-slate-400 hover:text-blue-600 cursor-pointer transition-colors">
              hub
            </span>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 mb-4 font-h3">Company</h4>
          <ul className="space-y-3">
            <li>
              <Link href="#" className="text-slate-500 hover:text-blue-600 underline decoration-2 underline-offset-4 transition-all">
                About T-Goda
              </Link>
            </li>
            <li>
              <Link href="#" className="text-slate-500 hover:text-blue-600 underline decoration-2 underline-offset-4 transition-all">
                Careers
              </Link>
            </li>
            <li>
              <Link href="#" className="text-slate-500 hover:text-blue-600 underline decoration-2 underline-offset-4 transition-all">
                Partner Hub
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 mb-4 font-h3">Support</h4>
          <ul className="space-y-3">
            <li>
              <Link href="#" className="text-slate-500 hover:text-blue-600 underline decoration-2 underline-offset-4 transition-all">
                Help Center
              </Link>
            </li>
            <li>
              <Link href="#" className="text-slate-500 hover:text-blue-600 underline decoration-2 underline-offset-4 transition-all">
                Trust & Safety
              </Link>
            </li>
            <li>
              <Link href="#" className="text-slate-500 hover:text-blue-600 underline decoration-2 underline-offset-4 transition-all">
                Accessibility
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 mb-4 font-h3">Legal</h4>
          <ul className="space-y-3">
            <li>
              <Link href="#" className="text-slate-500 hover:text-blue-600 underline decoration-2 underline-offset-4 transition-all">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="#" className="text-slate-500 hover:text-blue-600 underline decoration-2 underline-offset-4 transition-all">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="#" className="text-slate-500 hover:text-blue-600 underline decoration-2 underline-offset-4 transition-all">
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 mb-4 font-h3">Mobile</h4>
          <div className="space-y-3">
            <button className="w-full bg-slate-900 text-white p-2 rounded-md flex items-center gap-2 hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined text-sm">phone_iphone</span>
              App Store
            </button>
            <button className="w-full bg-slate-900 text-white p-2 rounded-md flex items-center gap-2 hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined text-sm">play_arrow</span>
              Google Play
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 py-8 border-t border-slate-200 text-center text-slate-500">
        © 2024 T-Goda Global Travel. All rights reserved.
      </div>
    </footer>
  );
}
