import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Star, Phone, Clock, Calendar, Heart, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useStore } from "@/store/useStore";
import { artisans } from "@/lib/mockData";
import { toast } from "sonner";

export function ArtisanProfilePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, favorites, toggleFavorite, addBooking } = useStore();
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingData, setBookingData] = useState({
    date: "",
    time: "",
    description: "",
    location: "",
  });

  const artisan = artisans.find((a) => a.id === id);

  if (!artisan) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold">Artisan not found</h1>
        <Button onClick={() => navigate("/search")} className="mt-4">
          Back to Search
        </Button>
      </div>
    );
  }

  const isFavorite = favorites.includes(artisan.id);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please sign in to book an artisan");
      navigate("/auth");
      return;
    }

    const booking = {
      id: `booking-${Date.now()}`,
      customerId: user.id,
      artisanId: artisan.id,
      artisanName: artisan.name,
      category: artisan.category,
      date: bookingData.date,
      time: bookingData.time,
      status: "pending" as const,
      description: bookingData.description,
      location: bookingData.location,
    };

    addBooking(booking);
    toast.success("Booking request sent!");
    setShowBookingForm(false);
    setBookingData({ date: "", time: "", description: "", location: "" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid gap-8 lg:grid-cols-3"
      >
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="relative aspect-[16/9] overflow-hidden bg-muted">
              <img
                src={artisan.image}
                alt={artisan.name}
                className="h-full w-full object-cover"
              />
              {artisan.verified && (
                <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
                  <Check className="h-4 w-4" />
                  Verified Professional
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">
                    {artisan.name}
                  </h1>
                  <p className="mt-1 text-lg text-muted-foreground">
                    {artisan.category}
                  </p>
                </div>
                <button
                  onClick={() => toggleFavorite(artisan.id)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:border-primary"
                >
                  <Heart
                    className={`h-5 w-5 ${
                      isFavorite
                        ? "fill-red-500 text-red-500"
                        : "text-foreground"
                    }`}
                  />
                </button>
              </div>

              <div className="mt-6 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <Star className="h-5 w-5 fill-primary text-primary" />
                  <span className="font-semibold">{artisan.rating}</span>
                  <span className="text-muted-foreground">
                    ({artisan.reviews} reviews)
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-5 w-5" />
                  <span>{artisan.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-5 w-5" />
                  <span>{artisan.experience} years experience</span>
                </div>
              </div>

              <div className="mt-8">
                <h2 className="text-xl font-semibold">About</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {artisan.bio}
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-border p-4">
                  <div className="text-sm text-muted-foreground">Hourly Rate</div>
                  <div className="mt-1 text-2xl font-bold text-primary">
                    ₦{artisan.hourlyRate.toLocaleString()}
                  </div>
                </div>
                <div className="rounded-lg border border-border p-4">
                  <div className="text-sm text-muted-foreground">Availability</div>
                  <div className="mt-1 text-2xl font-bold">
                    {artisan.available ? (
                      <span className="text-green-600">Available Now</span>
                    ) : (
                      <span className="text-muted-foreground">Unavailable</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="text-xl font-semibold">Contact & Book</h2>
              
              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  <span>{artisan.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <span>{artisan.state}, {artisan.lga}</span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => setShowBookingForm(!showBookingForm)}
                  disabled={!artisan.available}
                >
                  {showBookingForm ? "Cancel" : "Book Now"}
                </Button>
                <Button variant="outline" className="w-full" size="lg">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Artisan
                </Button>
              </div>
            </div>

            {showBookingForm && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <h3 className="font-semibold">Booking Details</h3>
                <form onSubmit={handleBooking} className="mt-4 space-y-4">
                  <div>
                    <Label htmlFor="date">Date</Label>
                    <div className="relative mt-1">
                      <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="date"
                        type="date"
                        className="pl-10"
                        value={bookingData.date}
                        onChange={(e) =>
                          setBookingData({ ...bookingData, date: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="time">Time</Label>
                    <div className="relative mt-1">
                      <Clock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="time"
                        type="time"
                        className="pl-10"
                        value={bookingData.time}
                        onChange={(e) =>
                          setBookingData({ ...bookingData, time: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="location">Service Location</Label>
                    <Input
                      id="location"
                      placeholder="Your address"
                      value={bookingData.location}
                      onChange={(e) =>
                        setBookingData({ ...bookingData, location: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Job Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe what you need..."
                      rows={4}
                      value={bookingData.description}
                      onChange={(e) =>
                        setBookingData({
                          ...bookingData,
                          description: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Confirm Booking
                  </Button>
                </form>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
