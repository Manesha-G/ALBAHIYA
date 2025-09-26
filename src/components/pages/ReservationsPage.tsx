import { HeroSlider } from "../HeroSlider";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import {
  Clock,
  Users,
  Calendar,
  CheckCircle,
} from "lucide-react";

export function ReservationsPage() {
  const reservationTips = [
    {
      icon: Clock,
      title: "Best Times to Visit",
      description:
        "For quieter dining, visit between 3-5 PM or after 9 PM",
    },
    {
      icon: Users,
      title: "Group Bookings",
      description:
        "For parties of 8+, please call ahead to ensure availability",
    },
    {
      icon: Calendar,
      title: "Advance Booking",
      description:
        "We recommend booking 2-3 days ahead for weekend dining",
    },
    {
      icon: CheckCircle,
      title: "Confirmation",
      description:
        "You'll receive SMS confirmation within 2 hours of booking",
    },
  ];

  const popularTimes = [
    {
      time: "7:00 AM",
      popularity: "Low",
      color: "bg-green-100 text-green-800",
    },
    {
      time: "8:00 AM",
      popularity: "Medium",
      color: "bg-yellow-100 text-yellow-800",
    },
    {
      time: "12:00 PM",
      popularity: "High",
      color: "bg-red-100 text-red-800",
    },
    {
      time: "1:00 PM",
      popularity: "High",
      color: "bg-red-100 text-red-800",
    },
    {
      time: "6:00 PM",
      popularity: "High",
      color: "bg-red-100 text-red-800",
    },
    {
      time: "7:00 PM",
      popularity: "High",
      color: "bg-red-100 text-red-800",
    },
    {
      time: "9:00 PM",
      popularity: "Medium",
      color: "bg-yellow-100 text-yellow-800",
    },
    {
      time: "10:00 PM",
      popularity: "Low",
      color: "bg-green-100 text-green-800",
    },
  ];

  return (
    <div>
      <HeroSlider
        title="MAKE RESERVATION"
        subtitle="Book Your Table"
        description="Secure your dining experience"
      />

      {/* Reservation Form Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Reservation Form */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Make a Reservation
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Reserve your table at AL-BAHIYA and experience
                authentic Asian fusion cuisine in a warm,
                welcoming atmosphere.
              </p>

              <Card className="p-8">
                <CardContent className="p-0">
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-700 mb-2">
                          Name *
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                          placeholder="Your Name"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 mb-2">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                          placeholder="+65 XXXX XXXX"
                          required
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-700 mb-2">
                          Date *
                        </label>
                        <input
                          type="date"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                          min={
                            new Date()
                              .toISOString()
                              .split("T")[0]
                          }
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 mb-2">
                          Time *
                        </label>
                        <select
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                          required
                        >
                          <option value="">Select Time</option>
                          <option value="06:00">6:00 AM</option>
                          <option value="06:30">6:30 AM</option>
                          <option value="07:00">7:00 AM</option>
                          <option value="07:30">7:30 AM</option>
                          <option value="08:00">8:00 AM</option>
                          <option value="08:30">8:30 AM</option>
                          <option value="09:00">9:00 AM</option>
                          <option value="09:30">9:30 AM</option>
                          <option value="10:00">
                            10:00 AM
                          </option>
                          <option value="10:30">
                            10:30 AM
                          </option>
                          <option value="11:00">
                            11:00 AM
                          </option>
                          <option value="11:30">
                            11:30 AM
                          </option>
                          <option value="12:00">
                            12:00 PM
                          </option>
                          <option value="12:30">
                            12:30 PM
                          </option>
                          <option value="13:00">1:00 PM</option>
                          <option value="13:30">1:30 PM</option>
                          <option value="14:00">2:00 PM</option>
                          <option value="14:30">2:30 PM</option>
                          <option value="15:00">3:00 PM</option>
                          <option value="15:30">3:30 PM</option>
                          <option value="16:00">4:00 PM</option>
                          <option value="16:30">4:30 PM</option>
                          <option value="17:00">5:00 PM</option>
                          <option value="17:30">5:30 PM</option>
                          <option value="18:00">6:00 PM</option>
                          <option value="18:30">6:30 PM</option>
                          <option value="19:00">7:00 PM</option>
                          <option value="19:30">7:30 PM</option>
                          <option value="20:00">8:00 PM</option>
                          <option value="20:30">8:30 PM</option>
                          <option value="21:00">9:00 PM</option>
                          <option value="21:30">9:30 PM</option>
                          <option value="22:00">
                            10:00 PM
                          </option>
                          <option value="22:30">
                            10:30 PM
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2">
                        Number of Guests *
                      </label>
                      <select
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                        required
                      >
                        <option value="">Select Guests</option>
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="5">5 Guests</option>
                        <option value="6">6 Guests</option>
                        <option value="7">7 Guests</option>
                        <option value="8">8 Guests</option>
                        <option value="8+">
                          8+ Guests (Please call)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-700 mb-2">
                        Special Requests
                      </label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                        placeholder="Any dietary requirements, allergies, special occasions, or seating preferences..."
                      ></textarea>
                    </div>

                    <div className="bg-amber-50 p-4 rounded-lg">
                      <p className="text-sm text-amber-800">
                        <strong>Please Note:</strong>{" "}
                        Reservations are held for 15 minutes
                        past the reserved time. For parties of 8
                        or more, please call us directly at +65
                        8375 5587.
                      </p>
                    </div>

                    <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 text-lg">
                      Confirm Reservation
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Tips and Information */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Reservation Tips
              </h3>

              <div className="space-y-6 mb-8">
                {reservationTips.map((tip, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4"
                  >
                    <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <tip.icon className="w-6 h-6 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {tip.title}
                      </h4>
                      <p className="text-gray-600">
                        {tip.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Popular Times */}
              <Card className="p-6 mb-8">
                <CardContent className="p-0">
                  <h4 className="font-semibold text-gray-900 mb-4">
                    Popular Dining Times
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {popularTimes.map((slot, index) => (
                      <div key={index} className="text-center">
                        <div className="text-sm font-medium text-gray-900 mb-1">
                          {slot.time}
                        </div>
                        <div
                          className={`text-xs px-2 py-1 rounded-full ${slot.color}`}
                        >
                          {slot.popularity}
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mt-4">
                    Green = Less busy, Yellow = Moderately busy,
                    Red = Very busy
                  </p>
                </CardContent>
              </Card>

              {/* Contact for Large Groups */}
              <Card className="p-6 bg-gray-50">
                <CardContent className="p-0">
                  <h4 className="font-semibold text-gray-900 mb-3">
                    Large Group Bookings
                  </h4>
                  <p className="text-gray-700 mb-4">
                    Planning a special event or dining with a
                    large group? We'd love to accommodate you!
                  </p>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p>• Groups of 8+ guests</p>
                    <p>• Private dining options available</p>
                    <p>• Custom menu arrangements</p>
                    <p>• Birthday and celebration packages</p>
                  </div>
                  <Button
                    variant="outline"
                    className="mt-4 border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white"
                  >
                    Call +65 8375 5587
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Cancellation Policy */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Reservation Policy
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="p-6">
                <CardContent className="p-0 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Free Cancellation
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Cancel or modify your reservation up to 2
                    hours before your booking time
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="p-0 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Punctuality
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Tables are held for 15 minutes past
                    reservation time
                  </p>
                </CardContent>
              </Card>

              <Card className="p-6">
                <CardContent className="p-0 text-center">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6 text-amber-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Party Size
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Please ensure your party size matches your
                    reservation
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}