import { HeroSlider } from "../HeroSlider";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";

export function MenuPage() {
  const menuItems = [
    {
      category: "Rice Dishes",
      items: [
        {
          name: "KAMPUNG FRIED RICE",
          price: "$7.50",
          description:
            "Homestyle Malay-style fried rice with sambal.",
        },
        {
          name: "CHINESE FRIED RICE",
          price: "$7.50",
          description:
            "Classic fried rice with light soy seasoning.",
        },
        {
          name: "PATTAYA FRIED RICE",
          price: "$8.50",
          description: "Fried rice wrapped in a thin omelette.",
        },
        {
          name: "SAMBAL FRIED RICE",
          price: "$7.50",
          description:
            "Spicy fried rice tossed with sambal chili.",
        },
        {
          name: "PETAI FRIED RICE",
          price: "$8.50",
          description:
            "Bold, spicy fried rice with petai beans.",
        },
        {
          name: "THAI FRIED RICE",
          price: "$7.50",
          description: "Fragrant fried rice with Thai spices.",
        },
      ],
    },
    {
      category: "Indian (Prata)",
      items: [
        {
          name: "EGG PRATA",
          price: "$2.70",
          description: "Traditional Indian flatbread with egg.",
        },
        {
          name: "TISSUE PRATA",
          price: "$5.00",
          description: "Paper-thin, crispy prata served sweet.",
        },
        {
          name: "COIN PRATA (6 PCS)",
          price: "$6.00",
          description: "Mini prata coins, perfect for sharing.",
        },
      ],
    },
    {
      category: "Whole Fish",
      items: [
        {
          name: "TIGA RASA (Three Flavour Sauce)",
          price: "$30.00",
          description:
            "Whole fish in a three-flavor sauce of sweet, sour, and spicy.",
        },
      ],
    },
    {
      category: "Thai (Noodles)",
      items: [
        {
          name: "TOMYAM (SOUP)",
          price: "$7.50",
          description:
            "Spicy, tangy tomyam noodle soup with Thai herbs.",
        },
        {
          name: "HONG KONG (WHITE SAUCE)",
          price: "$8.50",
          description:
            "Creamy white sauce noodles with vegetables.",
        },
        {
          name: "HOR FUN STYLE",
          price: "$7.50",
          description: "Noodles in smooth egg gravy.",
        },
        {
          name: "BANDUNG (RED SAUCE)",
          price: "$8.50",
          description:
            "Sweet and spicy noodles in rich red sauce.",
        },
      ],
    },
    {
      category: "Indian (Murtabak)",
      items: [
        {
          name: "CHICKEN MURTABAK",
          price: "$9.00",
          description:
            "Stuffed pancake with spiced chicken filling.",
        },
        {
          name: "MUTTON MURTABAK",
          price: "$9.00",
          description:
            "Stuffed pancake with spiced mutton filling.",
        },
        {
          name: "SARDINE MURTABAK",
          price: "$9.00",
          description: "Stuffed pancake with sardine filling.",
        },
        {
          name: "TUNA MURTABAK",
          price: "$9.00",
          description: "Stuffed pancake with tuna filling.",
        },
      ],
    },
    {
      category: "Thai (Vegetables)",
      items: [
        {
          name: "SAMBAL PETAI PRAWNS",
          price: "$10.00",
          description: "Spicy sambal petai beans with prawns.",
        },
        {
          name: "KANG KONG BELACAN",
          price: "$7.50",
          description:
            "Stir-fried water spinach with spicy shrimp paste.",
        },
        {
          name: "SEAFOOD CHAP CHYE",
          price: "$9.00",
          description:
            "Mixed vegetables braised with seafood flavours.",
        },
        {
          name: "BABY KAILAN IKAN MASIN",
          price: "$7.50",
          description: "Stir-fried kailan with salted fish.",
        },
        {
          name: "BABY KAILAN OYSTER SAUCE",
          price: "$7.50",
          description:
            "Crisp kailan tossed in savory oyster sauce.",
        },
        {
          name: "SAMBAL LONG BEANS",
          price: "$7.50",
          description:
            "Long beans wok-fried with sambal chili.",
        },
      ],
    },
    {
      category: "Mamak Goreng (With Egg Only)",
      items: [
        {
          name: "MEE GORENG MAMAK",
          price: "$7.00",
          description:
            "Mee served with sunny side up. Option to add chicken for +$2",
        },
        {
          name: "KWAYTEOW GORENG",
          price: "$7.00",
          description:
            "Kwayteow goreng served with sunny side up. Option to add chicken for +$2",
        },
      ],
    },
    {
      category: "Thai (Fish Head)",
      items: [
        {
          name: "CURRY",
          price: "$30.00",
          description:
            "Fish head simmered in a thick, spiced curry gravy.",
        },
      ],
    },
    {
      category: "Thai (Chicken)",
      items: [
        {
          name: "SWEET AND SOUR",
          price: "$9.50",
          description:
            "Tangy sweet and sour chicken with peppers.",
        },
        {
          name: "BLACK PEPPER",
          price: "$9.50",
          description: "Bold black pepper stir-fried chicken.",
        },
        {
          name: "BUTTER",
          price: "$9.50",
          description: "Creamy, buttery stir-fried chicken.",
        },
      ],
    },
    {
      category: "Thai (Prawn/Squid)",
      items: [
        {
          name: "SALTED EGG",
          price: "$11.00",
          description:
            "Rich salted egg yolk sauce with prawn or squid.",
        },
        {
          name: "TEMPURA",
          price: "$11.00",
          description:
            "Lightly battered and fried prawn or squid to golden perfection.",
        },
      ],
    },
    {
      category: "Thai (Soup)",
      items: [
        {
          name: "CLEAR SOUP",
          price: "$9.00",
          description: "Light, clear broth with subtle herbs.",
        },
        {
          name: "RED TOMYAM SOUP",
          price: "$9.00",
          description: "Spicy, sour tomyam with chili heat.",
        },
        {
          name: "THAI BEEF SOUP",
          price: "$9.00",
          description:
            "Hearty beef broth simmered with Thai spices.",
        },
        {
          name: "MIXED VEG SOUP",
          price: "$7.50",
          description:
            "Clear broth with seasonal fresh vegetables.",
        },
        {
          name: "WHITE TOMYAM SOUP",
          price: "$9.00",
          description:
            "Creamy, tangy Thai tomyam with rich spices.",
        },
        {
          name: "SUP GEARBOX (Bone Marrow Soup)",
          price: "$12.00",
          description:
            "Bone marrow soup slow cooked to perfection.",
        },
      ],
    },
    {
      category: "Thai (Omelette)",
      items: [
        {
          name: "ONION WITH CHILLI OMELETTE",
          price: "$5.00",
          description: "Fluffy omelette with onions and chili.",
        },
      ],
    },
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      "Rice Dishes": "bg-orange-100 text-orange-800",
      "Indian (Prata)": "bg-green-100 text-green-800",
      "Whole Fish": "bg-blue-100 text-blue-800",
      "Thai (Noodles)": "bg-red-100 text-red-800",
      "Indian (Murtabak)": "bg-purple-100 text-purple-800",
      "Thai (Vegetables)": "bg-emerald-100 text-emerald-800",
      "Mamak Goreng (With Egg Only)":
        "bg-yellow-100 text-yellow-800",
      "Thai (Fish Head)": "bg-cyan-100 text-cyan-800",
      "Thai (Chicken)": "bg-pink-100 text-pink-800",
      "Thai (Prawn/Squid)": "bg-indigo-100 text-indigo-800",
      "Thai (Soup)": "bg-teal-100 text-teal-800",
      "Thai (Omelette)": "bg-amber-100 text-amber-800",
    };
    return (
      colors[category as keyof typeof colors] ||
      "bg-gray-100 text-gray-800"
    );
  };

  return (
    <div>
      <HeroSlider
        title="EXPLORE MENU"
        subtitle="Culinary Excellence"
        description="Authentic flavors from four culinary traditions"
      />

      {/* Menu Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Complete Menu
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From traditional rice dishes to authentic curries,
              explore our diverse halal-certified menu featuring
              the best of Indian, Malay, Thai, and Western
              culinary traditions
            </p>
          </div>

          <div className="space-y-16">
            {menuItems.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <div className="flex items-center justify-center mb-8">
                  <Badge
                    className={`text-lg px-6 py-2 ${getCategoryColor(category.category)}`}
                  >
                    {category.category}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((item, itemIndex) => (
                    <Card
                      key={itemIndex}
                      className="hover:shadow-lg transition-shadow h-full"
                    >
                      <CardContent className="p-6 flex flex-col h-full">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-semibold text-gray-900 flex-1 pr-2">
                            {item.name}
                          </h4>
                          <span className="font-bold text-amber-600 whitespace-nowrap">
                            {item.price}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm flex-1">
                          {item.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Notice Section */}
      <section className="py-16 bg-amber-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Special Dietary Requirements
            </h3>
            <p className="text-gray-700 mb-4">
              We are happy to accommodate special dietary
              requirements and allergies. Please inform our
              staff when placing your order.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
              <div>
                <strong>Vegetarian Options:</strong>
                <br />
                Available for most dishes
              </div>
              <div>
                <strong>Spice Levels:</strong>
                <br />
                Mild, Medium, or Extra Spicy
              </div>
              <div>
                <strong>Allergies:</strong>
                <br />
                Please inform staff
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}