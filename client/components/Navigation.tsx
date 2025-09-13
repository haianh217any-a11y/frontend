import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navigation() {
  const location = useLocation();
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Check if current page has light background and needs dark navigation
  const lightBackgroundPages = [
    "/services/google-ads",
    "/services/tiktok-ads",
    "/services/zalo-ads",
    "/news",
    "/careers",
    "/projects",
    "/contact",
    "/services",
  ];

  const isDarkTheme = lightBackgroundPages.includes(location.pathname);

  const getLinkClasses = (path: string) => {
    const isActive = location.pathname === path;

    if (isDarkTheme) {
      // Dark theme for light backgrounds
      return isActive
        ? "text-blue-600 text-xl font-bold hover:text-blue-700 transition-colors border-b-2 border-blue-600 pb-1"
        : "text-gray-800 text-xl font-semibold hover:text-blue-600 transition-colors";
    } else {
      // Light theme for dark backgrounds
      return isActive
        ? "text-white text-xl font-bold hover:text-blue-200 transition-colors border-b-2 border-blue-400 pb-1"
        : "text-gray-100 text-xl font-semibold hover:text-white transition-colors";
    }
  };

  const getServicesLinkClasses = () => {
    const isServicesActive = location.pathname.startsWith("/services");

    if (isDarkTheme) {
      return isServicesActive
        ? "text-blue-600 text-xl font-bold hover:text-blue-700 transition-colors border-b-2 border-blue-600 pb-1"
        : "text-gray-800 text-xl font-semibold hover:text-blue-600 transition-colors";
    } else {
      return isServicesActive
        ? "text-white text-xl font-bold hover:text-blue-200 transition-colors border-b-2 border-blue-400 pb-1"
        : "text-gray-100 text-xl font-semibold hover:text-white transition-colors";
    }
  };

  const toggleMenu = () => setIsMenuOpen((v) => !v);
  const closeMenu = () => setIsMenuOpen(false);

  const isServicesActive = location.pathname.startsWith("/services");

  return (
    <nav
      className={`absolute top-0 left-0 w-full z-50 ${isDarkTheme ? "bg-white/95 backdrop-blur-sm shadow-sm" : ""}`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between relative">
          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-4">
            <img
              src={
                isDarkTheme
                  ? "https://cdn.builder.io/api/v1/image/assets%2F64148ec4deeb42e1aa5252728ca558c9%2F7b4a44b9255a483daadceabf314c30e1?format=webp&width=800"
                  : "https://api.builder.io/api/v1/image/assets/TEMP/2d18cafca5c4410b70883585e8d931797595e1c3?width=114"
              }
              alt="NECIMATECH GROUP Logo"
              className="w-10 h-10 sm:w-14 sm:h-14"
            />
            <span
              className={`text-lg sm:text-2xl font-bold ${isDarkTheme ? "text-gray-900" : "text-white"}`}
            >
              NECIMATECH GROUP
            </span>
          </div>

          {/* Navigation Links */}
          <div
            className={`hidden lg:flex items-center gap-4 flex-wrap justify-end`}
          >
            <Link to="/" className={getLinkClasses("/")}>
              Trang chủ
            </Link>
            <Link to="/about" className={getLinkClasses("/about")}>
              Giới thiệu
            </Link>
            <div
              className="relative group"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <Link
                to="/services"
                className={`${getServicesLinkClasses()} flex items-center gap-1`}
              >
                Dịch vụ cung cấp
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </Link>

              {/* Dropdown Menu */}
              <div
                className={`absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2 transition-all duration-200 ${
                  isServicesOpen
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-2"
                }`}
              >
                <Link
                  to="/services/google-ads"
                  className="block px-4 py-3 text-gray-800 hover:bg-blue-50 hover:text-blue-600 transition-colors font-semibold"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">G</span>
                    </div>
                    Google Ads
                  </div>
                </Link>
                <Link
                  to="/services/facebook-ads"
                  className="block px-4 py-3 text-gray-800 hover:bg-blue-50 hover:text-blue-600 transition-colors font-semibold"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">f</span>
                    </div>
                    Facebook Ads
                  </div>
                </Link>
                <Link
                  to="/services/tiktok-ads"
                  className="block px-4 py-3 text-gray-800 hover:bg-blue-50 hover:text-blue-600 transition-colors font-semibold"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">T</span>
                    </div>
                    TikTok Ads
                  </div>
                </Link>
                <Link
                  to="/services/booking-bao"
                  className="block px-4 py-3 text-gray-800 hover:bg-blue-50 hover:text-blue-600 transition-colors font-semibold"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">B</span>
                    </div>
                    Booking Báo
                  </div>
                </Link>
                <Link
                  to="/services/zalo-ads"
                  className="block px-4 py-3 text-gray-800 hover:bg-blue-50 hover:text-blue-600 transition-colors font-semibold"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">Z</span>
                    </div>
                    Zalo Ads
                  </div>
                </Link>
              </div>
            </div>
            <Link to="/news" className={getLinkClasses("/news")}>
              Tin tức
            </Link>
            <Link to="/careers" className={getLinkClasses("/careers")}>
              Tuyển dụng
            </Link>
            <Link to="/projects" className={getLinkClasses("/projects")}>
              Dự án
            </Link>
            <Link to="/contact" className={getLinkClasses("/contact")}>
              Liên hệ
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden ${isDarkTheme ? "text-gray-900" : "text-white"}`}
            onClick={toggleMenu}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          {/* Mobile Drawer & Overlay */}
          <div
            className={`lg:hidden fixed inset-0 z-[60] ${isMenuOpen ? "visible opacity-100" : "invisible opacity-0"} transition-opacity duration-200`}
          >
            {/* Overlay */}
            <div
              className={`absolute inset-0 bg-black/40`}
              onClick={closeMenu}
            />
            {/* Drawer */}
            <aside
              className={`${isDarkTheme ? "bg-white text-gray-800" : "bg-gray-900 text-gray-100"} fixed right-0 top-0 h-full w-72 sm:w-80 shadow-2xl transform ${isMenuOpen ? "translate-x-0" : "translate-x-full"} transition-transform duration-200`}
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-center justify-between px-4 py-4 border-b border-white/10 border-gray-200">
                <span className="font-semibold">Menu</span>
                <button
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="p-2 rounded hover:bg-white/10"
                >
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <nav className="flex flex-col">
                <Link
                  to="/"
                  onClick={closeMenu}
                  className="px-4 py-3 hover:bg-white/10"
                >
                  Trang chủ
                </Link>
                <Link
                  to="/about"
                  onClick={closeMenu}
                  className="px-4 py-3 hover:bg-white/10"
                >
                  Giới thiệu
                </Link>
                <Link
                  to="/services"
                  onClick={closeMenu}
                  className="px-4 py-3 hover:bg-white/10"
                >
                  Dịch vụ cung cấp
                </Link>
                <Link
                  to="/services/google-ads"
                  onClick={closeMenu}
                  className="px-4 py-3 hover:bg-white/10 pl-8"
                >
                  Google Ads
                </Link>
                <Link
                  to="/services/facebook-ads"
                  onClick={closeMenu}
                  className="px-4 py-3 hover:bg-white/10 pl-8"
                >
                  Facebook Ads
                </Link>
                <Link
                  to="/services/tiktok-ads"
                  onClick={closeMenu}
                  className="px-4 py-3 hover:bg-white/10 pl-8"
                >
                  TikTok Ads
                </Link>
                <Link
                  to="/services/zalo-ads"
                  onClick={closeMenu}
                  className="px-4 py-3 hover:bg-white/10 pl-8"
                >
                  Zalo Ads
                </Link>
                <Link
                  to="/services/booking-bao"
                  onClick={closeMenu}
                  className="px-4 py-3 hover:bg-white/10 pl-8"
                >
                  Booking Báo
                </Link>
                <Link
                  to="/news"
                  onClick={closeMenu}
                  className="px-4 py-3 hover:bg-white/10"
                >
                  Tin tức
                </Link>
                <Link
                  to="/careers"
                  onClick={closeMenu}
                  className="px-4 py-3 hover:bg-white/10"
                >
                  Tuyển dụng
                </Link>
                <Link
                  to="/projects"
                  onClick={closeMenu}
                  className="px-4 py-3 hover:bg-white/10"
                >
                  Dự án
                </Link>
                <Link
                  to="/contact"
                  onClick={closeMenu}
                  className="px-4 py-3 hover:bg-white/10"
                >
                  Liên hệ
                </Link>
              </nav>
            </aside>
          </div>
        </div>
      </div>
    </nav>
  );
}
