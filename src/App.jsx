import React, { useState } from 'react';
import { Search, MapPin, Calendar, ChevronRight, ShieldCheck, Zap, Gauge, Star, X, CreditCard, Banknote, User, Mail, Phone, CalendarDays } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const cars = [
  {
    id: 1,
    name: "Premium SUV",
    type: "SUV",
    price: 45,
    deposit: 300,
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1470&q=80",
    rating: 4.8,
    features: ["Big & Comfortable", "Powerful Engine", "Mountain Ready"],
    tag: "Customer Favorite"
  },
  {
    id: 2,
    name: "Luxury Sedan",
    type: "Sedan",
    price: 60,
    deposit: 400,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1470&q=80",
    rating: 4.9,
    features: ["Premium Interior", "Smooth Ride", "V6 Engine"],
    tag: "Free Upgrade Eligible"
  },
  {
    id: 3,
    name: "Sport Convertible",
    type: "Convertible",
    price: 85,
    deposit: 500,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1470",
    rating: 4.7,
    features: ["Very Fast", "2 Seats", "Aero Design"]
  },
  {
    id: 4,
    name: "Compact Economy",
    type: "Compact",
    price: 25,
    deposit: 150,
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=1469",
    rating: 4.5,
    features: ["Great Mileage", "Easy Park", "FWD"]
  },
  {
    id: 5,
    name: "Electric Eco",
    type: "Sedan",
    price: 50,
    deposit: 300,
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=1471",
    rating: 4.9,
    features: ["Zero Emissions", "Autopilot", "Silent"]
  },
  {
    id: 6,
    name: "Off-Road 4x4",
    type: "SUV",
    price: 55,
    deposit: 350,
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1470",
    rating: 4.6,
    features: ["Mud Tires", "AWD", "Adventure"]
  },
  {
    id: 7,
    name: "Supercar V8",
    type: "Sport",
    price: 150,
    deposit: 1000,
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1470",
    rating: 5.0,
    features: ["Extremely Fast", "Track Ready", "Loud"],
    tag: "New Arrival"
  },
  {
    id: 8,
    name: "Family Minivan",
    type: "Wagon",
    price: 40,
    deposit: 200,
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1470",
    rating: 4.4,
    features: ["7 Seats", "Extra Cargo", "Safe"]
  }
];

const categories = ["All", "SUV", "Sedan", "Sport", "Compact", "Convertible", "Wagon"];

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCar, setSelectedCar] = useState(null);
  const [pickupDate, setPickupDate] = useState("");
  const [dropoffDate, setDropoffDate] = useState("");
  const [totalCost, setTotalCost] = useState(0);

  const calculateTotalCost = (pickup, dropoff, carPrice) => {
    if (!pickup || !dropoff) {
      setTotalCost(0);
      return;
    }
    const start = new Date(pickup);
    const end = new Date(dropoff);
    const diffTime = Math.max(0, end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    setTotalCost(diffDays * carPrice);
  };

  const handlePickupDateChange = (e) => {
    const date = e.target.value;
    setPickupDate(date);
    if (selectedCar) {
      calculateTotalCost(date, dropoffDate, selectedCar.price);
    }
  };

  const handleDropoffDateChange = (e) => {
    const date = e.target.value;
    setDropoffDate(date);
    if (selectedCar) {
      calculateTotalCost(pickupDate, date, selectedCar.price);
    }
  };

  const filteredCars = cars.filter(car => {
    const matchesCategory = activeCategory === "All" || car.type === activeCategory;
    const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <nav className="w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-200 py-4 px-6 md:px-12 flex justify-between items-center sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
            <Gauge className="text-white w-7 h-7" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-2xl tracking-tight leading-none">Speedy Wheels</span>
            <span className="text-blue-600 text-xs font-bold uppercase tracking-wider">Car Rental</span>
          </div>
        </div>
        <div className="hidden md:flex space-x-8 items-center">
          <a href="#" className="text-slate-600 font-medium hover:text-blue-600 transition">Fleet</a>
          <a href="#" className="text-slate-600 font-medium hover:text-blue-600 transition">Policies</a>
          <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-bold border border-green-200">
            <ShieldCheck className="w-4 h-4" />
            Basic Security Included
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 text-slate-900">
              Fast, comfortable, and <span className="text-blue-600">ready for your vacation.</span>
            </h1>
            <p className="text-xl text-slate-500 mb-12">
              From premium SUVs for the mountains to luxury sedans. Credit cards and cash deposits accepted.
            </p>
            
            <div className="bg-white p-3 rounded-2xl shadow-xl shadow-slate-200/50 flex flex-col sm:flex-row items-center gap-3 border border-slate-100 max-w-3xl mx-auto">
              <div className="flex items-center flex-1 px-4 py-3 w-full bg-slate-50 rounded-xl">
                <MapPin className="text-blue-600 w-5 h-5 mr-3" />
                <input 
                  type="text" 
                  placeholder="Search a specific model... (e.g. Premium SUV)"
                  className="w-full outline-none text-slate-700 bg-transparent placeholder-slate-400 font-medium"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button onClick={() => document.getElementById('fleet').scrollIntoView({behavior: 'smooth'})} className="w-full sm:w-auto bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50">
                <Search className="w-5 h-5" />
                Find Vehicles
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div id="fleet" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-black mb-3 text-slate-900">Our Fleet</h2>
            <p className="text-slate-500 text-lg">Choose the perfect ride for your next journey.</p>
          </div>
          
          <div className="flex gap-3 overflow-x-auto pb-2 w-full md:w-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={'px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all border ' + (activeCategory === category ? 'bg-slate-900 text-white shadow-md border-slate-900' : 'bg-white text-slate-600 hover:bg-slate-100 border-slate-200')}
              >
                {category === 'All' ? 'All Vehicles' : category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence>
            {filteredCars.map(car => (
              <motion.div
                layout
                key={car.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 group hover:shadow-2xl hover:shadow-blue-900/5 hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-52 mb-5 overflow-hidden rounded-2xl bg-slate-100">
                  {car.tag && (
                    <div className="absolute top-3 left-3 z-10 bg-black/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full">
                      {car.tag}
                    </div>
                  )}
                  <img src={car.image} alt={car.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-black text-xl text-slate-900">{car.name}</h3>
                  <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2 py-1 rounded-md text-xs font-bold">
                    <Star className="w-3 h-3 fill-current" />
                    {car.rating}
                  </div>
                </div>
                <p className="text-slate-500 text-sm font-medium mb-4">{car.type}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {car.features.map((feature, idx) => (
                    <span key={idx} className="text-xs font-semibold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="pt-5 border-t border-slate-100 mt-auto">
                  <div className="flex justify-between items-end mb-4">
                    <div>
                      <span className="text-sm text-slate-500 font-medium">Price from</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-black text-slate-900">${car.price}</span>
                        <span className="text-slate-500 text-sm font-medium">/ day</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-400 block font-medium">Security Deposit</span>
                      <span className="text-sm font-bold text-slate-700">${car.deposit}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedCar(car)}
                    className="w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-blue-600/20"
                  >
                    Rent Now
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {filteredCars.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 border-dashed">
            <Zap className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No vehicles found</h3>
            <p className="text-slate-500">Try adjusting your filters or search query.</p>
          </div>
        )}
      </div>

      {/* Car Details & Rental Form Modal */}
      <AnimatePresence>
        {selectedCar && (
          <motion.div 
            key="modal-backdrop"
            onAnimationComplete={() => {
              setPickupDate("");
              setDropoffDate("");
              setTotalCost(0);
            }}
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm overflow-y-auto"
            onClick={() => setSelectedCar(null)}
          >
            <motion.div 
              key="modal-content"
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl relative flex flex-col md:flex-row my-auto"
            >
              <button 
              onClick={() => {
                setSelectedCar(null);
                setPickupDate("");
                setDropoffDate("");
                setTotalCost(0);
              }}
                className="absolute top-4 left-4 md:right-4 md:left-auto z-20 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-slate-900 hover:bg-white hover:text-red-500 transition-colors shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Side: Car Info */}
              <div className="w-full md:w-1/2 relative bg-slate-50 flex flex-col shrink-0 md:rounded-l-3xl rounded-t-3xl md:rounded-tr-none overflow-hidden">
                <div className="h-64 md:h-72 relative shrink-0">
                  <img src={selectedCar.image} alt={selectedCar.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                    <div>
                      <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full mb-2">{selectedCar.type}</span>
                      <h2 className="text-3xl font-black text-white">{selectedCar.name}</h2>
                    </div>
                  </div>
                </div>

                <div className="p-6 flex-grow">
                  <div className="flex gap-4 mb-6">
                    <div className="bg-white text-blue-700 px-4 py-4 rounded-2xl flex-1 flex flex-col items-center justify-center shadow-sm border border-slate-200">
                      <span className="text-xs font-bold uppercase tracking-wider mb-1 text-slate-400">Daily Rate</span>
                      <span className="text-3xl font-black text-slate-900">${selectedCar.price}</span>
                    </div>
                    <div className="bg-white text-slate-700 px-4 py-4 rounded-2xl flex-1 flex flex-col items-center justify-center shadow-sm border border-slate-200">
                      <span className="text-xs font-bold uppercase tracking-wider mb-1 text-slate-400">Security Deposit</span>
                      <span className="text-3xl font-black text-slate-900">${selectedCar.deposit}</span>
                    </div>
                  </div>

                  <h3 className="font-bold text-lg text-slate-900 mb-3">Vehicle Specifications</h3>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {selectedCar.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-slate-600 bg-white p-3 rounded-xl shadow-sm border border-slate-200">
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        <span className="font-semibold text-sm">{feature}</span>
                      </div>
                    ))}
                    <div className="flex items-center gap-2 text-slate-600 bg-white p-3 rounded-xl shadow-sm border border-slate-200">
                      <Star className="w-4 h-4 text-amber-500 fill-current" />
                      <span className="font-semibold text-sm">{selectedCar.rating} Customer Rating</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Rental Form */}
              <div className="w-full md:w-1/2 p-6 md:p-8 bg-white md:rounded-r-3xl rounded-b-3xl md:rounded-bl-none">
                <h3 className="text-2xl font-black text-slate-900 mb-2">Book this Vehicle</h3>
                <p className="text-slate-500 text-sm mb-6">Please fill in your details below to finalize the reservation.</p>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">First Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-medium text-slate-700 text-sm" placeholder="John" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">Last Name</label>
                      <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-medium text-slate-700 text-sm" placeholder="Doe" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-medium text-slate-700 text-sm" placeholder="john@example.com" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-medium text-slate-700 text-sm" placeholder="+1 (555) 000-0000" />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">Pick-up Date</label>
                      <div className="relative">
                        <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input type="date" value={pickupDate} onChange={handlePickupDateChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-medium text-slate-700 text-sm" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">Drop-off Date</label>
                      <div className="relative">
                        <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input type="date" value={dropoffDate} onChange={handleDropoffDateChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-medium text-slate-700 text-sm" />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 mt-4">
                    {totalCost > 0 && (
                      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-semibold text-slate-600">Daily Rate</span>
                          <span className="text-sm font-bold text-slate-900">${selectedCar.price}/day</span>
                        </div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-semibold text-slate-600">Days</span>
                          <span className="text-sm font-bold text-slate-900">{Math.ceil((new Date(dropoffDate) - new Date(pickupDate)) / (1000 * 60 * 60 * 24)) || 1}</span>
                        </div>
                        <div className="border-t border-blue-200 pt-3 flex justify-between items-center">
                          <span className="text-base font-black text-slate-900">Total Rental Cost</span>
                          <span className="text-3xl font-black text-blue-600">${totalCost}</span>
                        </div>
                      </div>
                    )}
                    <div className="flex flex-col gap-3">
                      <button type="button" className="w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold hover:bg-blue-600 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-slate-900/20 text-sm">
                        <CreditCard className="w-4 h-4" /> Book & Pay with Card
                      </button>
                      <button type="button" className="w-full bg-green-600 text-white py-3.5 rounded-xl font-bold hover:bg-green-500 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-green-600/20 text-sm">
                        <Banknote className="w-4 h-4" /> Book & Pay with Cash
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Footer Info related to story */}
      <div className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm mb-2">© 2026 Speedy Wheels Car Rental. All rights reserved.</p>
          <p className="text-xs max-w-2xl mx-auto">
            * Basic Security deposit does not cover engine failure due to negligence in the mountains. 
            Credit cards and cash deposits are accepted for most vehicles. 
            In an emergency, please call our 24/7 hotline immediately.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
