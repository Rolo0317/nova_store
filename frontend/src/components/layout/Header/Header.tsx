import { Link } from 'react-router-dom'
import { useUIStore } from '@/store/uiStore'
import { useWishlistStore } from '@/store/wishlistStore'
import CartIcon from './CartIcon'

function WishlistIcon() {
  const count = useWishlistStore((s) => s.count())
  return (
    <span className="relative">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
      </svg>
      {count > 0 && (
        <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-0.5 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
          {count > 9 ? '9+' : count}
        </span>
      )}
    </span>
  )
}

function ShieldLogo() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M18 2L32 8.5V21C32 28.5 26 33.5 18 35.5C10 33.5 4 28.5 4 21V8.5L18 2Z" fill="#0d47a1"/>
      <path d="M18 5L30 11V21C30 27.5 24.5 32 18 34C11.5 32 6 27.5 6 21V11L18 5Z" fill="#1565C0"/>
      <path d="M18 5L30 11V14L6 14V11L18 5Z" fill="#1976D2" fill-opacity="0.5"/>
      <line x1="7" y1="19.5" x2="29" y2="19.5" stroke="#42A5F5" stroke-width="0.8" stroke-opacity="0.5"/>
      <circle cx="7" cy="19.5" r="1.3" fill="#64B5F6"/>
      <circle cx="29" cy="19.5" r="1.3" fill="#64B5F6"/>
      <path d="M10.5 27V14.5H14L22 23.5V14.5H25.5V27H22L14 18V27H10.5Z" fill="white"/>
      <path d="M22.5 10L27.5 10L27.5 15" stroke="#90CAF9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="22.5" y1="10" x2="27.5" y2="15" stroke="#90CAF9" stroke-width="1.8" stroke-linecap="round"/>
    </svg>
  )
}

export default function Header() {
  const { isDarkMode, toggleDarkMode, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } =
    useUIStore()

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      {/* Main header row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 rounded-lg"
          aria-label="Nova Store — ir al catálogo"
        >
          <ShieldLogo />
          <div className="hidden sm:flex flex-col leading-none gap-0.5">
            <span className="font-bold text-[17px] tracking-tight leading-none">
              <span className="text-[#1565C0] dark:text-blue-400">Nova</span>
              <span className="text-slate-700 dark:text-slate-300"> Store</span>
            </span>
            <span className="text-[9.5px] text-slate-400 dark:text-slate-500 font-normal tracking-wider uppercase">
              Prueba Técnica · Locatel
            </span>
          </div>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-1">
          {/* Favorites */}
          <Link
            to="/favorites"
            aria-label={`Mis favoritos${useWishlistStore.getState().count() > 0 ? `, ${useWishlistStore.getState().count()} guardados` : ''}`}
            className="relative p-2 rounded-lg text-slate-600 hover:text-red-500 hover:bg-red-50 dark:text-slate-400 dark:hover:text-red-400 dark:hover:bg-red-900/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
          >
            <WishlistIcon />
          </Link>
          {/* Dark mode toggle */}
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={isDarkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
            className="p-2 rounded-lg text-slate-600 hover:text-primary-600 hover:bg-primary-50 dark:text-slate-400 dark:hover:text-primary-400 dark:hover:bg-primary-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
          >
            {isDarkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
              </svg>
            )}
          </button>

          {/* Cart */}
          <CartIcon />

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
            className="sm:hidden p-2 rounded-lg text-slate-600 hover:text-primary-600 hover:bg-primary-50 dark:text-slate-400 dark:hover:text-primary-400 dark:hover:bg-primary-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
          >
            {isMobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile nav panel */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegación móvil"
          className="sm:hidden border-t border-slate-200 dark:border-slate-800 animate-fade-in"
        >
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary-600 dark:hover:text-primary-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
              Catálogo
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
