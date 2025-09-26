import { HeroSlider } from "../HeroSlider";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Clock, MapPin, Phone, Star } from "lucide-react";
import restaurantInterior from "figma:asset/bef829e6e51370e60397905466dc9f7e7f122ae6.png";
import deliveryService from "figma:asset/e392c129a369c53f1f9f9613d88280ac0e9c4a45.png";
import teamStorefront from "figma:asset/375ebc4541398fbf5e48214d0bf367f53d8cb27f.png";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      title: "Authentic Asian Fusion",
      description:
        "Experience the perfect blend of traditional Asian flavors with modern culinary techniques.",
      image:
        "https://images.unsplash.com/photo-1665199020996-66cfdf8cba00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllZCUyMHJpY2UlMjBhc2lhbiUyMGZvb2R8ZW58MXx8fHwxNzU4Nzk5MTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Fresh Daily Ingredients",
      description:
        "We source the finest ingredients daily to ensure every dish meets our high standards.",
      image:
        "https://static.wixstatic.com/media/8019b4_ffeb915b8b1148cfa293baa7eb690407~mv2.jpg/v1/fill/w_975,h_717,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/8019b4_ffeb915b8b1148cfa293baa7eb690407~mv2.jpg",
    },
  ];

  return (
    <div>
      <HeroSlider
        title="AL-BAHIYA"
        subtitle="Halal Certified Cuisine"
        showButtons={true}
        onMenuClick={() => onNavigate("menu")}
        onReservationClick={() => onNavigate("reservations")}
      />

      {/* About Preview Section */}
      <section className="py-20 sm:py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900 mb-8 tracking-tight">
              Our Story
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
              AL-BAHIYA brings together the finest
              halal-certified Indian, Malay, Thai, and Western
              dishes, offering authentic flavors that celebrate
              Singapore's multicultural culinary heritage in a
              warm, family-friendly environment.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-8 font-light leading-relaxed">
                Located in the vibrant Changi area, our
                halal-certified restaurant serves as a culinary
                bridge between traditional cooking methods and
                contemporary dining experiences. From fragrant
                Indian biryanis to perfectly crafted prata,
                authentic Malay rendang, Thai curries, and
                Western favorites, every dish tells a story of
                Singapore's rich multicultural heritage.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-12">
                <div className="text-center">
                  <div className="text-4xl font-light text-gray-900 mb-3">
                    100+
                  </div>
                  <div className="text-gray-600 font-light">
                    Authentic Dishes
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-light text-gray-900 mb-3">
                    2000+
                  </div>
                  <div className="text-gray-600 font-light">
                    Happy Customers
                  </div>
                </div>
              </div>
              <Button
                onClick={() => onNavigate("about")}
                className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 text-base font-light tracking-wide rounded-none border-0 transition-all duration-300"
              >
                Learn More About Us
              </Button>
            </div>
            <div className="relative">
              <ImageWithFallback
                src={restaurantInterior}
                alt="AL-BAHIYA Restaurant Interior - Authentic Dining Experience"
                className="w-full h-[500px] sm:h-[600px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-24 lg:py-32 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900 mb-4 tracking-tight">
              What Makes Us Special
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {features.map((feature, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="aspect-[4/3] relative mb-8 overflow-hidden">
                  <ImageWithFallback
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-light text-gray-900 mb-4 tracking-wide">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 font-light leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-20 sm:py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900 mb-4 tracking-tight">
              Visit Us Today
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <MapPin className="w-8 h-8 text-gray-600 mx-auto mb-6" />
              <h3 className="text-lg font-light text-gray-900 mb-4 tracking-wide">
                Location
              </h3>
              <p className="text-gray-600 font-light leading-relaxed">
                428 Changi Rd, #01-02
                <br />
                Singapore 419871
              </p>
            </div>

            <div className="text-center">
              <Clock className="w-8 h-8 text-gray-600 mx-auto mb-6" />
              <h3 className="text-lg font-light text-gray-900 mb-4 tracking-wide">
                Hours
              </h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Monday - Sunday
                <br />
                06:00 AM - 11:00 PM
              </p>
            </div>

            <div className="text-center">
              <Phone className="w-8 h-8 text-gray-600 mx-auto mb-6" />
              <h3 className="text-lg font-light text-gray-900 mb-4 tracking-wide">
                Contact & Delivery
              </h3>
              <p className="text-gray-600 font-light leading-relaxed">
                +65 8375 5587
                <br />
                GrabFood | foodpanda
              </p>
            </div>
          </div>

          <div className="text-center mt-20">
            <div className="flex items-center justify-center space-x-3 mb-8">
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="w-4 h-4 fill-gray-300 text-gray-300"
                  />
                ))}
              </div>
              <span className="text-gray-500 font-light text-sm tracking-wide">
                4.8/5 based on 350+ reviews
              </span>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                onClick={() => onNavigate("menu")}
                className="bg-gray-900 hover:bg-gray-800 text-white px-10 py-4 text-base font-light tracking-wide rounded-none border-0 transition-all duration-300"
              >
                View Our Menu
              </Button>
              <Button
                onClick={() => onNavigate("reservations")}
                variant="outline"
                className="border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-10 py-4 text-base font-light tracking-wide bg-transparent rounded-none transition-all duration-300"
              >
                Make Reservation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Section */}
      <section className="py-20 sm:py-24 lg:py-32 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-8 tracking-tight">
                Order for Delivery
              </h2>
              <p className="text-xl text-gray-700 mb-12 font-light leading-relaxed">
                Enjoy AL-BAHIYA's authentic halal cuisine from
                the comfort of your home. We're available on
                major delivery platforms for your convenience.
              </p>
              <div className="space-y-6 mb-12">
                <div className="bg-white p-6 flex items-center space-x-4 border border-gray-100">
                  <div className="w-14 h-14 bg-gray-50 flex items-center justify-center">
                    <span className="text-gray-600 font-light text-sm tracking-wide">
                      GB
                    </span>
                  </div>
                  <div>
                    <p className="text-lg font-light text-gray-900 tracking-wide">
                      GrabFood
                    </p>
                    <p className="text-sm text-gray-500 font-light">
                      Fast delivery
                    </p>
                  </div>
                </div>
                <div className="bg-white p-6 flex items-center space-x-4 border border-gray-100">
                  <div className="w-14 h-14 bg-gray-50 flex items-center justify-center">
                    <span className="text-gray-600 font-light text-sm tracking-wide">
                      FP
                    </span>
                  </div>
                  <div>
                    <p className="text-lg font-light text-gray-900 tracking-wide">
                      foodpanda
                    </p>
                    <p className="text-sm text-gray-500 font-light">
                      Quick & easy
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-gray-600 font-light tracking-wide">
                Delivery Hours: Monday to Sunday, 06:00 AM -
                11:00 PM
              </p>
            </div>
            <div className="relative">
              <ImageWithFallback
                src={deliveryService}
                alt="AL-BAHIYA Delivery Service Team"
                className="w-full h-[500px] sm:h-[600px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}