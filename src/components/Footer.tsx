import { MapPin, Phone, Clock, Instagram } from "lucide-react";
import logo from "figma:asset/f3b782b2bf4eeacabaa7f3f4c19e2977fcf914b5.png";

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const quickLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "menu", label: "Menu" },
    { id: "gallery", label: "Gallery" },
    { id: "contact", label: "Contact" },
    { id: "reservations", label: "Reservations" },
  ];

  return (
    <footer className="bg-gray-900 text-white py-16 lg:py-20">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <img
                src={logo}
                alt="AL-BAHIYA Logo"
                className="w-6 h-6"
              />
              <h3 className="text-xl font-light tracking-wide text-white">
                AL-BAHIYA
              </h3>
            </div>
            <p className="text-gray-400 mb-6 font-light leading-relaxed">
              Halal-certified Indian, Malay, Thai & Western cuisine serving 
              Singapore's multicultural community.
            </p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 border border-gray-600 flex items-center justify-center hover:border-white transition-colors cursor-pointer group">
                <Instagram className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-light mb-6 tracking-wide">Quick Links</h4>
            <ul className="space-y-3 text-gray-400">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-white transition-colors font-light text-sm tracking-wide"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-light mb-6 tracking-wide">Contact Info</h4>
            <div className="space-y-4 text-gray-400">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <div className="font-light text-sm leading-relaxed">
                  <p>428 Changi Rd, #01-02</p>
                  <p>Singapore 419871</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <p className="font-light text-sm">+65 8375 5587</p>
              </div>
              <div className="flex items-center space-x-3">
                <Instagram className="w-4 h-4 flex-shrink-0" />
                <p className="font-light text-sm">@albahiya.sg</p>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-light mb-6 tracking-wide">
              Opening Hours
            </h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <div className="font-light text-sm">
                  <p>Daily</p>
                  <p className="text-gray-500">06:00 AM - 11:00 PM</p>
                </div>
              </div>
              <div className="text-sm text-gray-500 mt-6 font-light leading-relaxed">
                <p>Breakfast: 6:00 AM - 10:00 AM</p>
                <p>Lunch: 10:00 AM - 3:00 PM</p>
                <p>Dinner: 3:00 PM - 10:00 PM</p>
                <p className="mt-3">Delivery: GrabFood | foodpanda</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm font-light tracking-wide">
              &copy; 2024 AL-BAHIYA Restaurant. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm mt-2 md:mt-0 font-light tracking-wide">
              Crafted for Singapore's food lovers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}