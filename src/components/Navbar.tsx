import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import SafariEnquiryPopup from './popup';

const navLinks = [
  { label: 'Accommodation', href: '/accommodation-at-red-panda' },
  { label: 'Singalila National Park', href: '/singalila-national-park' },
  { label: 'Red Panda Expedition', href: '/red-panda-expedition' },
  { label: 'Contact Us', href: '/contact-us' },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const currentPath =
    typeof window !== 'undefined'
      ? window.location.pathname.replace(/\/+$/, '') || '/'
      : '/';

  useEffect(() => {
    document.body.style.overflow = drawerOpen || showPopup ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen, showPopup]);

  useEffect(() => {
    if (!drawerOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleNavClick = (href: string) => {
    setDrawerOpen(false);

    if (href.startsWith('/')) {
      window.location.href = href;
      return;
    }

    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  const openBookingPopup = () => {
    setDrawerOpen(false);
    setShowPopup(true);
  };

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 w-full bg-[#292923] py-3 shadow-lg shadow-black/20 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setDrawerOpen(false);
              window.location.href = '/';
            }}
            className="flex shrink-0 items-center"
          >
            <img
              src="/images/logo-redpanda.webp"
              alt="Red Panda Outpost"
              className="h-auto w-[180px] object-contain invert transition-transform duration-300 hover:scale-105 motion-reduce:transition-none sm:w-[230px] lg:w-[260px] xl:w-[280px]"
            />
          </a>

          {/* Side Dropdown Menu Toggle (All viewports) */}
          <button
            type="button"
            className="-mr-2 inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:border-[#c75c2a] hover:bg-white/10 sm:-mr-3 lg:absolute lg:right-4 lg:top-1/2 lg:mr-0 lg:-translate-y-1/2"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={drawerOpen}
            aria-controls="side-navigation"
          >
           
            <span className="relative h-[22px] w-[22px]">
              <Menu
                size={22}
                className={`absolute inset-0 transition-all duration-300 motion-reduce:transition-none ${
                  drawerOpen ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`}
              />
              <X
                size={22}
                className={`absolute inset-0 transition-all duration-300 motion-reduce:transition-none ${
                  drawerOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Side Dropdown / Drawer */}
      <div
        id="side-navigation"
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-[55] transition-all duration-300 ${
          drawerOpen ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />

        {/* Right Side Panel */}
        <aside
          className={`absolute bottom-0 right-0 top-0 flex w-full max-w-sm flex-col justify-between border-l border-white/10 bg-[#292923] px-6 pb-8 pt-6 shadow-2xl transition-transform duration-300 ease-out sm:px-8 ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#d99a72]">
                Explore Outpost
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X size={22} />
              </button>
            </div>

            <nav aria-label="Primary navigation" className="flex flex-col gap-2">
              {navLinks.map((link, index) => {
                const isActive = currentPath === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    style={{ transitionDelay: drawerOpen ? `${150 + index * 80}ms` : '0ms' }}
                    className={`group flex items-center justify-between rounded-sm border-b border-white/5 px-2 py-3.5 font-serif text-2xl transition-all duration-500 motion-reduce:transition-none ${
                      drawerOpen ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                    } ${
                      isActive
                        ? 'text-[#d99a72]'
                        : 'text-white/90 hover:text-[#d99a72]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowRight
                      size={16}
                      className="text-[#c75c2a] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </a>
                );
              })}
            </nav>
          </div>

          <div
            style={{ transitionDelay: drawerOpen ? '500ms' : '0ms' }}
            className={`border-t border-white/10 pt-6 transition-all duration-500 motion-reduce:transition-none ${
              drawerOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <button
              type="button"
              onClick={openBookingPopup}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#c75c2a] px-6 py-3.5 text-sm font-medium text-white shadow-lg transition-all duration-300 hover:bg-[#a84920]"
            >
              Book Your Stay
              <ArrowRight size={16} />
            </button>
          </div>
        </aside>
      </div>

      {/* Booking Popup */}
      {showPopup && <SafariEnquiryPopup onClose={() => setShowPopup(false)} />}
    </>
  );
}