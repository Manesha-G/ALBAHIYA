import { HeroSlider } from "../HeroSlider";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Card, CardContent } from "../ui/card";
import { Users, Award, Clock, Heart } from "lucide-react";
import teamStorefront from "figma:asset/375ebc4541398fbf5e48214d0bf367f53d8cb27f.png";

export function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Passion for Food",
      description:
        "Every dish is prepared with love and dedication to authentic flavors.",
    },
    {
      icon: Users,
      title: "Community Focus",
      description:
        "We serve our local community with pride and genuine hospitality.",
    },
    {
      icon: Award,
      title: "Quality Standards",
      description:
        "We maintain the highest standards in food preparation and service.",
    },
    {
      icon: Clock,
      title: "Fresh Daily",
      description:
        "All ingredients are sourced fresh daily for optimal taste and quality.",
    },
  ];

  const team = [
    {
      name: "Chef Rahman",
      role: "Head Chef",
      description:
        "20+ years of experience in Asian fusion cuisine",
      image:
        "https://images.unsplash.com/photo-1583394838336-acd977736f90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwY29va2luZ3xlbnwxfHx8fDE3NTg3OTkzMDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Sarah Lim",
      role: "Restaurant Manager",
      description:
        "Ensuring exceptional dining experiences since 2015",
      image:
        "https://images.unsplash.com/photo-1607632775515-eacb50e145a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMG1hbmFnZXJ8ZW58MXx8fHwxNzU4Nzk5MzAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <div>
      <HeroSlider
        title="ABOUT US"
        subtitle="Our Story"
        description="Discover our passion for authentic halal cuisine"
      />

      {/* Main Story Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Our Culinary Heritage
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                AL-BAHIYA was founded with a simple yet profound
                mission: to serve authentic, halal-certified
                cuisine that celebrates Singapore's
                multicultural food heritage. Located in the
                heart of Changi, we have been proudly serving
                our community with Indian, Malay, Thai, and
                Western dishes.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Our name "AL-BAHIYA" means "beautiful" in
                Arabic, reflecting our commitment to creating
                beautiful, halal culinary experiences that bring
                families together. We specialize in authentic
                dishes from diverse traditions - from aromatic
                Indian biryanis to traditional Malay rendang,
                from spicy Thai curries to beloved Western
                favorites.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Every recipe in our kitchen has been carefully
                crafted to honor traditional cooking methods
                while incorporating the freshest local
                ingredients. We believe that great food is not
                just about taste - it's about creating memories
                and fostering connections within our community.
              </p>
            </div>
            <div className="relative">
              <ImageWithFallback
                src={teamStorefront}
                alt="AL-BAHIYA Restaurant Team and Storefront"
                className="w-full h-[400px] sm:h-[500px] object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do at
              AL-BAHIYA
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center p-6 hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-0">
                  <value.icon className="w-12 h-12 text-amber-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Our Journey in Numbers
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-amber-600 mb-2">
                100+
              </div>
              <div className="text-gray-600">Menu Items</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-amber-600 mb-2">
                2000+
              </div>
              <div className="text-gray-600">
                Happy Customers
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-amber-600 mb-2">
                365
              </div>
              <div className="text-gray-600">Days Open</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              "To preserve and celebrate the authentic flavors
              of Asian cuisine while creating a warm, welcoming
              space where families and friends can gather to
              share memorable dining experiences."
            </p>
            <div className="bg-amber-50 p-8 rounded-lg">
              <p className="text-lg text-gray-700">
                At AL-BAHIYA, we're not just serving food -
                we're preserving culinary traditions, supporting
                our local community, and creating a space where
                the diverse flavors of Asia come together in
                perfect harmony. Every meal we serve is a
                celebration of Singapore's rich multicultural
                heritage.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}