import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "figma:asset/f3b782b2bf4eeacabaa7f3f4c19e2977fcf914b5.png";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navbar({
  currentPage,
  onNavigate,
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "HOME" },
    { id: "about", label: "ABOUT" },
    { id: "menu", label: "MENU" },
    { id: "gallery", label: "GALLERY" },
    { id: "contact", label: "CONTACT" },
    { id: "reservations", label: "RESERVATIONS" },
  ];

  const handleNavigation = (page: string) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-black/5">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <button
              onClick={() => handleNavigation("home")}
              className="flex items-center space-x-3"
            >
              <img
                src={logo}
                alt="AL-BAHIYA Logo"
                className="w-8 h-8"
              />
              <h1 className="text-xl font-light tracking-wide text-gray-900">
                AL-BAHIYA
              </h1>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-12">
            {navItems.slice(0, -1).map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`text-sm font-light tracking-wide transition-all duration-300 relative ${
                  currentPage === item.id
                    ? "text-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {item.label}
                {currentPage === item.id && (
                  <div className="absolute -bottom-1 left-0 right-0 h-px bg-gray-900"></div>
                )}
              </button>
            ))}
            {/* Special Reservations Button */}
            <button
              onClick={() => handleNavigation("reservations")}
              className={`px-6 py-2 text-sm font-light tracking-wider border transition-all duration-300 ${
                currentPage === "reservations"
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-transparent text-gray-900 border-gray-900 hover:bg-gray-900 hover:text-white"
              }`}
            >
              Reservations
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-gray-900 transition-colors p-2"
            >
              {isMenuOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="py-4 space-y-2 bg-white/95 backdrop-blur-md border-t border-black/5">
              {navItems.slice(0, -1).map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`block w-full text-left px-4 py-3 text-sm font-light tracking-wide transition-colors ${
                    currentPage === item.id
                      ? "text-gray-900 bg-gray-50"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              {/* Special Mobile Reservations Button */}
              <div className="px-4 pt-2">
                <button
                  onClick={() =>
                    handleNavigation("reservations")
                  }
                  className={`w-full px-4 py-3 text-sm font-light tracking-wider border transition-all duration-300 ${
                    currentPage === "reservations"
                      ? "bg-gray-900 text-white border-gray-900"
                      : "bg-transparent text-gray-900 border-gray-900 hover:bg-gray-900 hover:text-white"
                  }`}
                >
                  RESERVATIONS
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}