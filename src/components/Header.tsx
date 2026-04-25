import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white/95 backdrop-blur-sm fixed top-0 w-full z-50 border-b border-slate-200 shadow-sm antialiased font-h1">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between px-6 h-20">
        <div className="flex items-center gap-10">
          <Link href="/" className="text-2xl font-black tracking-tight text-blue-600">
            T-Goda
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-blue-600 border-b-2 border-blue-600 pb-1 font-bold transition-all duration-200"
            >
              Explore
            </Link>
            <Link
              href="/hotel"
              className="text-slate-600 font-medium hover:text-blue-500 transition-all duration-200"
            >
              Hotels
            </Link>
            <Link
              href="/search"
              className="text-slate-600 font-medium hover:text-blue-500 transition-all duration-200"
            >
              Flights
            </Link>
            <Link
              href="/"
              className="text-slate-600 font-medium hover:text-blue-500 transition-all duration-200"
            >
              Deals
            </Link>
            <Link
              href="/"
              className="text-slate-600 font-medium hover:text-blue-500 transition-all duration-200"
            >
              Support
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden lg:block text-slate-600 font-medium px-4 py-2 hover:text-blue-600 transition-all active:scale-95">
            Sign In
          </button>
          <button className="bg-primary text-on-primary px-6 py-2.5 rounded-lg font-label-md hover:opacity-90 transition-all active:scale-95 shadow-md">
            Create Account
          </button>
        </div>
      </div>
    </header>
  );
}
