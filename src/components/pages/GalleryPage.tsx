import { HeroSlider } from "../HeroSlider";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import restaurantInterior from "figma:asset/bef829e6e51370e60397905466dc9f7e7f122ae6.png";
import deliveryService from "figma:asset/e392c129a369c53f1f9f9613d88280ac0e9c4a45.png";
import teamStorefront from "figma:asset/375ebc4541398fbf5e48214d0bf367f53d8cb27f.png";

export function GalleryPage() {
  const galleryImages = [
    {
      src: restaurantInterior,
      alt: "AL-BAHIYA Restaurant Interior",
      category: "Interior",
    },
    {
      src: deliveryService,
      alt: "Our Chefs",
      category: "Delivery",
    },
    {
      src: teamStorefront,
      alt: "AL-BAHIYA Team at Storefront",
      category: "Our Team",
    },
    {
      src: "https://images.unsplash.com/photo-1653849942524-ef2c6882d70d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWxhbCUyMGluZGlhbiUyMGZvb2QlMjBjdXJyeSUyMHJpY2V8ZW58MXx8fHwxNzU4ODAxNjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Halal Indian Curry & Rice",
      category: "Indian Cuisine",
    },
    {
      src: "https://i.pinimg.com/736x/f0/67/98/f0679876b60a240f3228ae736a920a4e.jpg",
      alt: "Chinese Food Platter",
      category: "Multi-Cuisine",
    },
    {
      src: "https://images.unsplash.com/photo-1673874302519-46c05e420384?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaW5nYXBvcmUlMjBhc2lhbiUyMGZvb2QlMjB2YXJpZXR5fGVufDF8fHx8MTc1ODgwMTYyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Singapore Asian Food Varieties",
      category: "Specialties",
    },
    {
      src: "data:image/jpeg;base64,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",
      alt: "Western food",
      category: "Western Dishes",
    },
    {
      src: "https://theflavoursofkitchen.com/wp-content/uploads/2021/08/Thai-Red-Curry-1-scaled.jpg",
      alt: "Thai Curry",
      category: "Curry Dishes",
    },
    {
      src: "https://images.unsplash.com/photo-1555126634-323283e090fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfXxtdXJ0YWJhayUyMGluZGlhbiUyMGZvb2R8ZW58MXx8fHwxNzU4Nzk5MzQ1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Murtabak Special",
      category: "Indian Specials",
    },
    {
      src: "https://carveyourcraving.com/wp-content/uploads/2020/12/Spicy-tom-yum-soup.jpg",
      alt: "Tom Yam Soup",
      category: "Soups",
    },
  ];

  return (
    <div>
      <HeroSlider
        title="GALLERY"
        subtitle="Visual Journey"
        description="Experience our culinary artistry"
      />

      {/* Main Gallery Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our Culinary Showcase
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From sizzling woks to perfectly plated dishes,
              experience the artistry and passion that goes into
              every meal at AL-BAHIYA
            </p>
          </div>

          {/* Masonry Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => {
              // Create varied heights for masonry effect
              const heights = [
                "h-64",
                "h-80",
                "h-72",
                "h-96",
                "h-64",
                "h-88",
                "h-72",
                "h-80",
                "h-64",
              ];
              const height = heights[index % heights.length];

              return (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <ImageWithFallback
                    src={image.src}
                    alt={image.alt}
                    className={`w-full ${height} object-cover group-hover:scale-105 transition-transform duration-300`}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3">
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {image.alt}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {image.category}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our Specialties
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🍚</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Rice Dishes
              </h3>
              <p className="text-gray-600 text-sm">
                Traditional and fusion fried rice varieties
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🫓</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Indian Breads
              </h3>
              <p className="text-gray-600 text-sm">
                Fresh prata and murtabak specialties
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🍜</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Noodles & Soups
              </h3>
              <p className="text-gray-600 text-sm">
                Authentic Thai and Chinese noodle dishes
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🐟</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Seafood
              </h3>
              <p className="text-gray-600 text-sm">
                Fresh fish and seafood preparations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram-style CTA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Share Your AL-BAHIYA Experience
          </h3>
          <p className="text-gray-600 mb-6">
            Tag us @albahiya.sg in your photos and become part
            of our food community!
          </p>
          <div className="flex justify-center space-x-4">
            <div className="bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-1 rounded-lg">
              <div className="bg-white p-3 rounded-lg">
                <span className="text-2xl">📸</span>
              </div>
            </div>
            <div className="bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors cursor-pointer">
              Follow @albahiya.sg
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}