import {
  ChevronDown,
  Clock,
  Facebook,
  Globe,
  Headphones,
  Instagram,
  MapPin,
  Menu,
  Search,
  Send,
  Shield,
  Star,
  Twitter,
  Users,
  X,
  Youtube,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useListDestinations, useListPackages } from "./hooks/useQueries";

const STATIC_DESTINATIONS = [
  {
    id: 1,
    name: "Santorini",
    location: "Greece",
    description:
      "Iconic white-washed villages perched on volcanic cliffs above the deep blue Aegean Sea.",
    price: 1299,
    image: "/assets/generated/dest-santorini.dim_600x400.jpg",
  },
  {
    id: 2,
    name: "Bali",
    location: "Indonesia",
    description:
      "Lush tropical paradise with terraced rice paddies, ancient temples, and vibrant culture.",
    price: 899,
    image: "/assets/generated/dest-bali.dim_600x400.jpg",
  },
  {
    id: 3,
    name: "Paris",
    location: "France",
    description:
      "The city of love — iconic Eiffel Tower, world-class cuisine, and timeless elegance.",
    price: 1499,
    image: "/assets/generated/dest-paris.dim_600x400.jpg",
  },
  {
    id: 4,
    name: "Maldives",
    location: "Indian Ocean",
    description:
      "Pristine overwater bungalows, crystal-clear turquoise lagoons, and vibrant coral reefs.",
    price: 2199,
    image: "/assets/generated/dest-maldives.dim_600x400.jpg",
  },
];

const STATIC_PACKAGES = [
  {
    id: 1,
    title: "Greek Islands Explorer",
    duration: 10,
    price: 2499,
    description:
      "Discover the magic of Santorini, Mykonos, and Rhodes with curated tours, luxury stays, and authentic Greek cuisine.",
    image: "/assets/generated/dest-santorini.dim_600x400.jpg",
    rating: 4.9,
    reviews: 248,
  },
  {
    id: 2,
    title: "Bali Wellness Retreat",
    duration: 7,
    price: 1899,
    description:
      "Rejuvenate your soul with yoga sessions, spa treatments, temple visits, and rice terrace trekking in magical Bali.",
    image: "/assets/generated/dest-bali.dim_600x400.jpg",
    rating: 4.8,
    reviews: 312,
  },
  {
    id: 3,
    title: "Paris Romance Package",
    duration: 6,
    price: 2199,
    description:
      "A dreamy Parisian escape with Seine river cruises, Louvre visits, gourmet dining, and charming boutique hotels.",
    image: "/assets/generated/dest-paris.dim_600x400.jpg",
    rating: 4.9,
    reviews: 186,
  },
];

const NAV_LINKS = [
  { label: "Destinations", href: "#destinations" },
  { label: "Packages", href: "#packages" },
  { label: "Deals", href: "#deals" },
  { label: "Blog", href: "#blog" },
  { label: "My Trips", href: "#trips" },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchDest, setSearchDest] = useState("");
  const [searchDate, setSearchDate] = useState("");
  const [searchTravelers, setSearchTravelers] = useState("2");
  const [email, setEmail] = useState("");

  const { data: backendDestinations } = useListDestinations();
  const { data: backendPackages } = useListPackages();

  const destinations =
    backendDestinations && backendDestinations.length > 0
      ? backendDestinations.map(([id, d], i) => ({
          id: Number(id),
          name: d.name,
          location: d.location,
          description: d.description,
          price: d.price,
          image:
            STATIC_DESTINATIONS[i % STATIC_DESTINATIONS.length]?.image ??
            "/assets/generated/dest-santorini.dim_600x400.jpg",
        }))
      : STATIC_DESTINATIONS;

  const packages =
    backendPackages && backendPackages.length > 0
      ? backendPackages.map(([id, p], i) => ({
          id: Number(id),
          title: p.title,
          duration: Number(p.duration),
          price: p.price,
          description: p.description,
          image:
            STATIC_PACKAGES[i % STATIC_PACKAGES.length]?.image ??
            "/assets/generated/dest-santorini.dim_600x400.jpg",
          rating: STATIC_PACKAGES[i % STATIC_PACKAGES.length]?.rating ?? 4.8,
          reviews: STATIC_PACKAGES[i % STATIC_PACKAGES.length]?.reviews ?? 100,
        }))
      : STATIC_PACKAGES;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="min-h-screen font-sans"
      style={{ backgroundColor: "oklch(0.963 0.014 88)" }}
    >
      {/* NAVBAR */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-md" : "shadow-none"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-2.5 shrink-0"
            data-ocid="nav.link"
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "oklch(0.452 0.095 196)" }}
            >
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <div
                className="text-sm font-bold"
                style={{ color: "oklch(0.22 0.012 240)" }}
              >
                WanderVista
              </div>
              <div
                className="text-[10px] font-medium"
                style={{ color: "oklch(0.52 0.015 250)" }}
              >
                Travel
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            data-ocid="nav.panel"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="flex items-center gap-0.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors hover:bg-gray-50"
                style={{ color: "oklch(0.35 0.012 240)" }}
                data-ocid="nav.link"
              >
                {link.label}
                <ChevronDown className="w-3.5 h-3.5 opacity-50" />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              className="p-2 rounded-lg hover:bg-gray-50 transition-colors"
              aria-label="Search"
              data-ocid="nav.search_input"
            >
              <Search
                className="w-4.5 h-4.5"
                style={{ color: "oklch(0.52 0.015 250)" }}
              />
            </button>
            <button
              type="button"
              className="px-4 py-2 text-sm font-semibold rounded-pill border transition-colors hover:bg-gray-50"
              style={{
                borderColor: "oklch(0.452 0.095 196)",
                color: "oklch(0.452 0.095 196)",
                borderRadius: "999px",
              }}
              data-ocid="nav.sign_in_button"
            >
              Sign In
            </button>
            <button
              type="button"
              className="px-4 py-2 text-sm font-semibold rounded-full text-white transition-all hover:opacity-90 hover:shadow-md"
              style={{
                backgroundColor: "oklch(0.452 0.095 196)",
                borderRadius: "999px",
              }}
              data-ocid="nav.book_now_button"
            >
              Book Now
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-ocid="nav.toggle"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="py-2 text-sm font-medium"
                style={{ color: "oklch(0.35 0.012 240)" }}
                onClick={() => setMobileMenuOpen(false)}
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-2 mt-3">
              <button
                type="button"
                className="flex-1 py-2 text-sm font-semibold border rounded-full"
                style={{
                  borderColor: "oklch(0.452 0.095 196)",
                  color: "oklch(0.452 0.095 196)",
                }}
                data-ocid="nav.sign_in_button"
              >
                Sign In
              </button>
              <button
                type="button"
                className="flex-1 py-2 text-sm font-semibold rounded-full text-white"
                style={{ backgroundColor: "oklch(0.452 0.095 196)" }}
                data-ocid="nav.book_now_button"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* HERO */}
        <section
          className="relative w-full flex items-center justify-center overflow-hidden"
          style={{ height: "100vh", minHeight: "600px" }}
        >
          <img
            src="/assets/generated/hero-travel.dim_1600x900.jpg"
            alt="Beautiful mountain landscape"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(0,0,0,0.38)" }}
          />
          <div className="relative z-10 text-center text-white px-4 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <p className="text-sm font-semibold uppercase tracking-widest mb-4 opacity-90">
                ✦ Discover The World
              </p>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-5">
                Explore the World's
                <br />
                <span style={{ color: "oklch(0.88 0.12 186)" }}>
                  Most Beautiful
                </span>{" "}
                Places
              </h1>
              <p className="text-lg md:text-xl opacity-85 mb-8 leading-relaxed">
                Unforgettable journeys await you. Let WanderVista craft your
                perfect travel experience.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  className="px-8 py-3.5 text-sm font-semibold rounded-full text-white transition-all hover:opacity-90 hover:shadow-lg"
                  style={{
                    backgroundColor: "oklch(0.452 0.095 196)",
                    borderRadius: "999px",
                  }}
                  data-ocid="hero.primary_button"
                >
                  Explore Destinations
                </button>
                <button
                  type="button"
                  className="px-8 py-3.5 text-sm font-semibold rounded-full border-2 border-white text-white transition-all hover:bg-white hover:text-gray-900"
                  style={{ borderRadius: "999px" }}
                  data-ocid="hero.secondary_button"
                >
                  View Packages
                </button>
              </div>
            </motion.div>
          </div>
          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white opacity-60 animate-bounce">
            <ChevronDown className="w-6 h-6" />
          </div>
        </section>

        {/* SEARCH BAR */}
        <section id="search" className="relative z-10 -mt-8 px-4">
          <div className="max-w-[1100px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="bg-white rounded-2xl shadow-card p-2 flex flex-col sm:flex-row gap-2"
            >
              <div
                className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl"
                style={{ backgroundColor: "oklch(0.963 0.014 88)" }}
              >
                <MapPin
                  className="w-4 h-4 shrink-0"
                  style={{ color: "oklch(0.452 0.095 196)" }}
                />
                <input
                  type="text"
                  placeholder="Where do you want to go?"
                  value={searchDest}
                  onChange={(e) => setSearchDest(e.target.value)}
                  className="bg-transparent text-sm outline-none w-full placeholder:text-gray-400"
                  data-ocid="search.input"
                />
              </div>
              <div
                className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl"
                style={{ backgroundColor: "oklch(0.963 0.014 88)" }}
              >
                <Clock
                  className="w-4 h-4 shrink-0"
                  style={{ color: "oklch(0.452 0.095 196)" }}
                />
                <input
                  type="date"
                  value={searchDate}
                  onChange={(e) => setSearchDate(e.target.value)}
                  className="bg-transparent text-sm outline-none w-full text-gray-600"
                  data-ocid="search.input"
                />
              </div>
              <div
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl"
                style={{ backgroundColor: "oklch(0.963 0.014 88)" }}
              >
                <Users
                  className="w-4 h-4 shrink-0"
                  style={{ color: "oklch(0.452 0.095 196)" }}
                />
                <select
                  value={searchTravelers}
                  onChange={(e) => setSearchTravelers(e.target.value)}
                  className="bg-transparent text-sm outline-none text-gray-600 cursor-pointer"
                  data-ocid="search.select"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={String(n)}>
                      {n} Traveler{n > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                className="px-6 py-2.5 text-sm font-semibold rounded-xl text-white transition-all hover:opacity-90 flex items-center gap-2"
                style={{
                  backgroundColor: "oklch(0.452 0.095 196)",
                  borderRadius: "12px",
                }}
                data-ocid="search.submit_button"
              >
                <Search className="w-4 h-4" />
                Search
              </button>
            </motion.div>
          </div>
        </section>

        {/* DESTINATIONS */}
        <section id="destinations" className="py-20 px-4">
          <div className="max-w-[1200px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <p
                className="text-sm font-semibold uppercase tracking-widest mb-3"
                style={{ color: "oklch(0.452 0.095 196)" }}
              >
                Popular Destinations
              </p>
              <h2
                className="text-3xl md:text-4xl font-bold"
                style={{ color: "oklch(0.22 0.012 240)" }}
              >
                Where Do You Want to Go?
              </h2>
            </motion.div>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              data-ocid="destinations.list"
            >
              {destinations.map((dest, i) => (
                <motion.div
                  key={dest.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group bg-white rounded-[16px] overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
                  data-ocid={`destinations.item.${i + 1}`}
                >
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <div className="flex items-center gap-1 text-white text-xs font-medium">
                        <MapPin className="w-3 h-3" />
                        {dest.location}
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3
                      className="font-bold text-base mb-1"
                      style={{ color: "oklch(0.22 0.012 240)" }}
                    >
                      {dest.name}
                    </h3>
                    <p
                      className="text-xs leading-relaxed mb-3"
                      style={{ color: "oklch(0.52 0.015 250)" }}
                    >
                      {dest.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span
                        className="text-xs"
                        style={{ color: "oklch(0.52 0.015 250)" }}
                      >
                        From{" "}
                        <span
                          className="text-base font-bold"
                          style={{ color: "oklch(0.452 0.095 196)" }}
                        >
                          ${dest.price}
                        </span>
                      </span>
                      <button
                        type="button"
                        className="px-3.5 py-1.5 text-xs font-semibold rounded-full text-white transition-all hover:opacity-90"
                        style={{
                          backgroundColor: "oklch(0.452 0.095 196)",
                          borderRadius: "999px",
                        }}
                        data-ocid={`destinations.item.${i + 1}`}
                      >
                        Explore
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PACKAGES */}
        <section
          id="packages"
          className="py-20 px-4"
          style={{ backgroundColor: "oklch(0.91 0.038 85)" }}
        >
          <div className="max-w-[1200px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <p
                className="text-sm font-semibold uppercase tracking-widest mb-3"
                style={{ color: "oklch(0.452 0.095 196)" }}
              >
                Featured Travel Packages
              </p>
              <h2
                className="text-3xl md:text-4xl font-bold"
                style={{ color: "oklch(0.22 0.012 240)" }}
              >
                Curated Experiences
              </h2>
            </motion.div>

            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-7"
              data-ocid="packages.list"
            >
              {packages.map((pkg, i) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                  className="group bg-white rounded-[18px] overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
                  data-ocid={`packages.item.${i + 1}`}
                >
                  <div className="relative overflow-hidden h-52">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span
                        className="text-xs font-semibold"
                        style={{ color: "oklch(0.22 0.012 240)" }}
                      >
                        {pkg.rating}
                      </span>
                      <span
                        className="text-xs"
                        style={{ color: "oklch(0.52 0.015 250)" }}
                      >
                        ({pkg.reviews})
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3
                      className="font-bold text-lg mb-1.5"
                      style={{ color: "oklch(0.22 0.012 240)" }}
                    >
                      {pkg.title}
                    </h3>
                    <div
                      className="flex items-center gap-1.5 mb-3"
                      style={{ color: "oklch(0.52 0.015 250)" }}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span className="text-xs">
                        {pkg.duration} Days / {pkg.duration - 1} Nights
                      </span>
                    </div>
                    <p
                      className="text-sm leading-relaxed mb-4"
                      style={{ color: "oklch(0.52 0.015 250)" }}
                    >
                      {pkg.description}
                    </p>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span
                          className="text-xs"
                          style={{ color: "oklch(0.52 0.015 250)" }}
                        >
                          Per person
                        </span>
                        <div
                          className="text-2xl font-bold"
                          style={{ color: "oklch(0.452 0.095 196)" }}
                        >
                          ${pkg.price.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="w-full py-3 text-sm font-semibold rounded-xl text-white transition-all hover:opacity-90"
                      style={{
                        backgroundColor: "oklch(0.452 0.095 196)",
                        borderRadius: "10px",
                      }}
                      data-ocid={`packages.item.${i + 1}`}
                    >
                      View Package
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE */}
        <section id="deals" className="py-20 px-4">
          <div className="max-w-[1200px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-14"
            >
              <p
                className="text-sm font-semibold uppercase tracking-widest mb-3"
                style={{ color: "oklch(0.452 0.095 196)" }}
              >
                Why Choose Us
              </p>
              <h2
                className="text-3xl md:text-4xl font-bold"
                style={{ color: "oklch(0.22 0.012 240)" }}
              >
                Why Choose WanderVista?
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                {
                  icon: (
                    <Globe
                      className="w-7 h-7"
                      style={{ color: "oklch(0.452 0.095 196)" }}
                    />
                  ),
                  title: "150+ Destinations",
                  desc: "Explore our handpicked selection of destinations across 6 continents, from hidden gems to iconic landmarks.",
                },
                {
                  icon: (
                    <Shield
                      className="w-7 h-7"
                      style={{ color: "oklch(0.452 0.095 196)" }}
                    />
                  ),
                  title: "Safe & Secure Travel",
                  desc: "Your safety is our priority. We partner only with trusted operators and offer comprehensive travel insurance.",
                },
                {
                  icon: (
                    <Headphones
                      className="w-7 h-7"
                      style={{ color: "oklch(0.452 0.095 196)" }}
                    />
                  ),
                  title: "24/7 Expert Support",
                  desc: "Our dedicated travel experts are available around the clock to assist you before, during, and after your journey.",
                },
              ].map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="text-center"
                >
                  <div
                    className="w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: "oklch(0.92 0.04 196)" }}
                  >
                    {feature.icon}
                  </div>
                  <h3
                    className="text-xl font-bold mb-3"
                    style={{ color: "oklch(0.22 0.012 240)" }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "oklch(0.52 0.015 250)" }}
                  >
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FIND YOUR JOURNEY */}
        <section
          className="py-20 px-4"
          style={{ backgroundColor: "oklch(0.452 0.095 196)" }}
        >
          <div className="max-w-[900px] mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm font-semibold uppercase tracking-widest mb-3 text-white/70">
                Start Your Adventure
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
                Find Your Perfect Journey
              </h2>
              <p className="text-white/80 mb-10 text-base">
                Tell us where you want to go and we'll build you a tailor-made
                itinerary.
              </p>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-2 flex flex-col sm:flex-row gap-2">
                <div className="flex-1 flex items-center gap-2 bg-white rounded-xl px-4 py-3">
                  <MapPin
                    className="w-4 h-4 shrink-0"
                    style={{ color: "oklch(0.452 0.095 196)" }}
                  />
                  <input
                    type="text"
                    placeholder="Destination"
                    className="bg-transparent text-sm outline-none w-full"
                    data-ocid="journey.input"
                  />
                </div>
                <div className="flex-1 flex items-center gap-2 bg-white rounded-xl px-4 py-3">
                  <Clock
                    className="w-4 h-4 shrink-0"
                    style={{ color: "oklch(0.452 0.095 196)" }}
                  />
                  <input
                    type="text"
                    placeholder="Travel Dates"
                    className="bg-transparent text-sm outline-none w-full"
                    data-ocid="journey.input"
                  />
                </div>
                <div className="flex-1 flex items-center gap-2 bg-white rounded-xl px-4 py-3">
                  <Users
                    className="w-4 h-4 shrink-0"
                    style={{ color: "oklch(0.452 0.095 196)" }}
                  />
                  <input
                    type="text"
                    placeholder="No. of Travelers"
                    className="bg-transparent text-sm outline-none w-full"
                    data-ocid="journey.input"
                  />
                </div>
                <button
                  type="button"
                  className="px-6 py-3 text-sm font-semibold rounded-xl text-white transition-all hover:opacity-90"
                  style={{
                    backgroundColor: "oklch(0.36 0.075 196)",
                    borderRadius: "10px",
                  }}
                  data-ocid="journey.submit_button"
                >
                  Search Now
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* STATS */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "150+", label: "Destinations" },
                { value: "50K+", label: "Happy Travelers" },
                { value: "12+", label: "Years Experience" },
                { value: "4.9★", label: "Average Rating" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <div
                    className="text-3xl md:text-4xl font-bold mb-1"
                    style={{ color: "oklch(0.452 0.095 196)" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-sm"
                    style={{ color: "oklch(0.52 0.015 250)" }}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer style={{ backgroundColor: "oklch(0.91 0.038 85)" }}>
        <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "oklch(0.452 0.095 196)" }}
                >
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div
                    className="text-sm font-bold"
                    style={{ color: "oklch(0.22 0.012 240)" }}
                  >
                    WanderVista
                  </div>
                  <div
                    className="text-[10px]"
                    style={{ color: "oklch(0.52 0.015 250)" }}
                  >
                    Travel
                  </div>
                </div>
              </div>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: "oklch(0.45 0.015 250)" }}
              >
                Crafting unforgettable travel experiences since 2012. Your
                journey, our passion.
              </p>
              <div className="flex gap-3">
                {[
                  { Icon: Facebook, label: "Facebook" },
                  { Icon: Twitter, label: "Twitter" },
                  { Icon: Instagram, label: "Instagram" },
                  { Icon: Youtube, label: "YouTube" },
                ].map(({ Icon, label }) => (
                  <button
                    type="button"
                    key={label}
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all hover:opacity-80"
                    style={{ backgroundColor: "oklch(0.452 0.095 196)" }}
                    aria-label={label}
                  >
                    <Icon className="w-4 h-4 text-white" />
                  </button>
                ))}
              </div>
            </div>

            {/* Links */}
            {[
              {
                title: "Destinations",
                links: [
                  "Europe",
                  "Asia Pacific",
                  "Americas",
                  "Africa",
                  "Middle East",
                ],
              },
              {
                title: "Company",
                links: ["About Us", "Our Team", "Careers", "Press", "Partners"],
              },
              {
                title: "Support",
                links: [
                  "Help Center",
                  "Contact Us",
                  "FAQs",
                  "Travel Insurance",
                  "Booking Policy",
                ],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4
                  className="font-bold text-sm mb-4"
                  style={{ color: "oklch(0.22 0.012 240)" }}
                >
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="/"
                        className="text-sm transition-colors hover:opacity-80"
                        style={{ color: "oklch(0.45 0.015 250)" }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div
            className="rounded-2xl p-6 mb-10 flex flex-col md:flex-row items-center justify-between gap-5"
            style={{ backgroundColor: "oklch(0.452 0.095 196)" }}
          >
            <div className="text-white">
              <h4 className="font-bold text-lg mb-1">
                Subscribe to Our Newsletter
              </h4>
              <p className="text-sm text-white/75">
                Get travel inspiration and exclusive deals delivered to your
                inbox.
              </p>
            </div>
            <div className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/20 border border-white/30 text-white placeholder:text-white/60 rounded-full px-4 py-2.5 text-sm outline-none w-full md:w-64 focus:bg-white/25"
                data-ocid="newsletter.input"
              />
              <button
                type="button"
                className="bg-white rounded-full p-2.5 transition-all hover:shadow-lg shrink-0"
                style={{ color: "oklch(0.452 0.095 196)" }}
                data-ocid="newsletter.submit_button"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom row */}
          <div
            className="flex flex-col md:flex-row items-center justify-between gap-3 pt-6 border-t"
            style={{ borderColor: "oklch(0.85 0.03 85)" }}
          >
            <p className="text-sm" style={{ color: "oklch(0.52 0.015 250)" }}>
              © {new Date().getFullYear()} WanderVista Travel. All rights
              reserved.
            </p>
            <p className="text-xs" style={{ color: "oklch(0.6 0.015 250)" }}>
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                className="underline hover:opacity-80"
                target="_blank"
                rel="noreferrer"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
