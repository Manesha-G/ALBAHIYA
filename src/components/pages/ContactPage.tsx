import { HeroSlider } from "../HeroSlider";
import { Card, CardContent } from "../ui/card";
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  Navigation,
} from "lucide-react";
import logo from "figma:asset/f3b782b2bf4eeacabaa7f3f4c19e2977fcf914b5.png";

export function ContactPage() {
  return (
    <div>
      <HeroSlider
        title="CONTACT US"
        subtitle="Connect With Us"
        description="Visit us at Changi Road"
      />

      {/* Contact Information Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Visit AL-BAHIYA
            </h2>
            <p className="text-lg text-gray-600">
              We're located in the heart of Changi, easily
              accessible and ready to serve you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <MapPin className="w-12 h-12 text-amber-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  Location
                </h3>
                <p className="text-gray-600">
                  428 Changi Rd, #01-02
                  <br />
                  Singapore 419871
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <Phone className="w-12 h-12 text-amber-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  Phone
                </h3>
                <p className="text-gray-600">
                  +65 8375 5587
                  <br />
                  Call for reservations
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <Clock className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  Hours
                </h3>
                <p className="text-gray-600">
                  Monday - Sunday
                  <br />
                  06:00 AM - 11:00 PM
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <Mail className="w-12 h-12 text-amber-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  Follow Us
                </h3>
                <p className="text-gray-600">
                  @albahiya.sg
                  <br />
                  Instagram
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map and Details Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Map Placeholder */}

            <div className="bg-gray-300 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <Navigation className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-600">Interactive Map</p>
                <p className="text-sm text-gray-500">
                  428 Changi Rd, #01-02, Singapore 419871
                </p>
              </div>
            </div>

            {/* Location Details */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Find Us Easily
              </h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">
                      1
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      By MRT
                    </h4>
                    <p className="text-gray-600">
                      Take the East West Line to Tanah Merah
                      Station. AL-BAHIYA is a short walk from
                      the station.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">
                      2
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      By Bus
                    </h4>
                    <p className="text-gray-600">
                      Multiple bus services (2, 9, 24, 35) stop
                      near our location on Changi Road.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">
                      3
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      By Car
                    </h4>
                    <p className="text-gray-600">
                      Parking is available nearby. We're easily
                      accessible from the ECP (East Coast
                      Parkway).
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">
                      4
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Delivery
                    </h4>
                    <p className="text-gray-600">
                      We partner with major delivery platforms
                      for your convenience. Order from home!
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-amber-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Landmark
                </h4>
                <p className="text-gray-700">
                  Look for our distinctive AL-BAHIYA signage on
                  Changi Road. We're located near the Changi
                  Village area, close to Singapore Expo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Hours Detail */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Operating Hours
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-6">
                <CardContent className="p-0">
                  <h4 className="font-semibold text-gray-900 mb-4">
                    Daily Schedule
                  </h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Monday
                      </span>
                      <span className="font-medium">
                        06:00 AM - 11:00 PM
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Tuesday
                      </span>
                      <span className="font-medium">
                        06:00 AM - 11:00 PM
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Wednesday
                      </span>
                      <span className="font-medium">
                        06:00 AM - 11:00 PM
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Thursday
                      </span>
                      <span className="font-medium">
                        06:00 AM - 11:00 PM
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Friday
                      </span>
                      <span className="font-medium">
                        06:00 AM - 11:00 PM
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Saturday
                      </span>
                      <span className="font-medium">
                        06:00 AM - 11:00 PM
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Sunday
                      </span>
                      <span className="font-medium">
                        06:00 AM - 11:00 PM
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="p-0">
                  <h4 className="font-semibold text-gray-900 mb-4">
                    Peak Times
                  </h4>
                  <div className="space-y-4">
                    <div className="bg-yellow-50 p-3 rounded-lg">
                      <div className="font-medium text-yellow-800 mb-1">
                        Lunch Rush
                      </div>
                      <div className="text-sm text-yellow-700">
                        11:00 AM - 1:00 PM
                      </div>
                    </div>
                    <div className="bg-orange-50 p-3 rounded-lg">
                      <div className="font-medium text-orange-800 mb-1">
                        Afternoon Peak
                      </div>
                      <div className="text-sm text-orange-700">
                        1:00 PM - 3:00 PM
                      </div>
                    </div>
                    <div className="bg-red-50 p-3 rounded-lg">
                      <div className="font-medium text-red-800 mb-1">
                        Dinner Rush
                      </div>
                      <div className="text-sm text-red-700">
                        7:00 PM - 9:00 PM
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-4">
                    For faster service, consider visiting during
                    off-peak hours or call ahead to place your
                    order.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Have Questions?
              </h3>
              <p className="text-gray-600">
                Send us a message and we'll get back to you as
                soon as possible
              </p>
            </div>

            <Card className="p-8">
              <CardContent className="p-0">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                        placeholder="Your Name"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                        placeholder="Your Phone"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">
                      Subject
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent">
                      <option>General Inquiry</option>
                      <option>Reservation Question</option>
                      <option>Catering Services</option>
                      <option>Feedback</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                      placeholder="Please tell us how we can help you..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-semibold transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}