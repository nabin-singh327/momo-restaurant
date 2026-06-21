import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaPlay, FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { GiCookingPot, GiBalloons } from "react-icons/gi";
import { MdRestaurantMenu } from "react-icons/md";
import MenuItemCard from "../components/MenuItemCard";
import { categories, getMenuByCategory } from "../data/menu";
import momoImage from '../assets/momo1.png';
import EllipseImage from '../assets/Ellipse1.png';
import customerImg from '../assets/CustomerThumbsUp.png'; 

const testimonials = [
  { name: "Livia Dias", text: "Only the best momo you can find in the market. Different Varieties of momo to choose from. Will be visiting again soon", rating: 5 },
  { name: "Ram Sharma", text: "Amazing food and wonderful service. The buff momo here is simply outstanding!", rating: 5 },
];

const Home = () => {
  const [activeTab, setActiveTab] = useState("Buff");
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  return (
    <div>
    <section className="relative w-full h-full bg-white px-6 md:px-16 py-12 md:py-20 flex flex-col md:flex-row items-center justify-between overflow-hidden">
      
      {/* Left Content Area */}
      <div className="w-full md:w-1/2 flex flex-col items-start z-10">
        <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-2">
          RESTAURANT
        </span>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-tight mb-4">
          The 
          <span className="relative inline-flex items-center justify-center mx-2.5 transform -rotate-3 select-none">
              <span className="relative z-10 px-6 py-2.5 text-orange-600 font-extrabold italic text-4xl sm:text-5xl lg:text-6xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.1)]">
                #One
              </span>
              <svg className="absolute inset-0 w-full h-full object-cover scale-y-110 scale-x-105 text-[#E25C1D]" viewBox="0 0 100 100" preserveAspectRatio="none" fill="currentColor">
                <path d="M4,10 C15,8 35,5 65,7 C80,8 92,12 96,18 C98,24 94,38 95,55 C96,72 98,82 92,88 C85,94 60,91 35,93 C15,95 5,91 2,82 C-1,72 2,50 1,35 C0,20 1,12 4,10 Z M12,14 C8,40 6,65 10,84 C25,82 55,85 86,80 C90,60 88,35 84,20 C64,22 34,18 12,14 Z" />
              </svg>
            </span>
          <br />
          Momo <span className="text-orange-600">Restaurant</span>
        </h1>
        
        <p className="text-gray-600 text-base md:text-lg mb-8 max-w-md">
          More than <span className="text-orange-600 font-bold">20+ Varieties</span> of momo available for you
        </p>
        
        <Link 
  to="/menu" // Make sure this matches the path defined in your App.jsx routes
  className="bg-teal-800 text-white font-medium px-6 py-3 rounded-full inline-flex items-center gap-2 hover:bg-teal-900 transition-all group shadow-lg shadow-teal-900/10"
>
  Explore Food Menu 
  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
</Link>
      </div>

      {/* Right Visual Area (Images and Decorative Shapes) */}
      <div className="w-full md:w-1/2 relative mt-12 md:mt-0 flex justify-center items-center h-100 md:h-125">
        
        {/* Large Decorative Orange Circle Backdrop */}
        <div className="absolute right-[-5%] top-[-30%]">
          <img
            src={EllipseImage}
            alt="Ellipse Decorative Shape"
            className="w-110 h-180"
          />
        </div>
        
        {/* Decorative Grid Dots (Top Left) */}
        {/* <div className="absolute left-4 top-4 grid grid-cols-5 gap-2 opacity-80 z-10">
          {[...Array(25)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-slate-800 rounded-full"></div>
          ))}
        </div> */}

        {/* Decorative Grid Dots (Bottom Right) */}
        {/* <div className="absolute right-0 bottom-4 grid grid-cols-5 gap-2 opacity-60 z-10">
          {[...Array(25)].map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 bg-white rounded-full"></div>
          ))}
        </div> */}

        {/* Main Momo Dish Image Container */}
        <div className="transform rotate-2">
          
            <img
              src={momoImage}
              alt="Main Momo Dish"
              className="w-155.5 h-108.5"
            />
            </div>
        
      </div>

    </section>
  



      {/* Why Customers Love Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full md:w-1/2 flex justify-center items-center relative">
          <div className="w-50 max-w-110 aspect-4/5 bg-[#0C6967] rounded-t-full relative flex items-end justify-center shadow-inner">
            
            {/* The Image (set to w-full and object-cover to fit perfectly) */}
            <img 
              src={customerImg} 
              alt="Happy customer giving thumbs up" 
              className="w-full object-bottom"
            />
            
          </div>
        </div>
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why Customers <span className="text-primary">Love Us</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                We take pride in serving authentic Nepali momos made with the finest ingredients. Our recipes have been passed down through generations, ensuring every bite is filled with tradition, love, and incredible flavor. From our warm ambiance to our friendly staff, we create memorable dining experiences.
              </p>
              <Link to="/about" className="btn-primary">
                Explore Our Story <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Most Popular Recipes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Our Most <span className="text-primary">Popular</span> Recipes
            </h2>
            <p className="text-gray-400 text-sm">Browse through a varieties of recipes with fresh ingredients selected only from the best places</p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center gap-3 mb-10">
            {categories.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full text-sm font-medium border transition-all ${
                  activeTab === tab
                    ? "bg-white border-gray-300 shadow-sm text-gray-800"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {getMenuByCategory(activeTab).slice(0, 3).map((item) => (
              <MenuItemCard key={item.id} item={item} size="sm" />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/menu" className="btn-primary">
              Explore Our Menu <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Banner */}
      <section className="py-16 bg-gray-800 text-white text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          We Offer People <span className="text-primary">The Service They Want</span>
        </h2>
      </section>

      {/* Video / Process Section */}
      <section
        className="relative py-24 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&h=600&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Process behind the making</h2>
          <p className="text-gray-300 mb-8">See how only chefs cooks only the best momos</p>
          <button className="flex items-center gap-3 mx-auto bg-white/20 backdrop-blur-sm border border-white/40 text-white px-6 py-3 rounded-full hover:bg-white/30 transition-all">
            <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
              <FaPlay size={10} />
            </div>
            Watch the Video
          </button>
        </div>
      </section>

      {/* Services Icons */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center mb-10">
            {[
              { icon: <GiCookingPot size={40} className="text-primary mx-auto mb-3" />, title: "Quality Food", desc: "Only the best food with top quality products and ingredients" },
              { icon: <GiBalloons size={40} className="text-primary mx-auto mb-3" />, title: "Private Party", desc: "Get the best food for all your private parties and gatherings" },
              { icon: <MdRestaurantMenu size={40} className="text-primary mx-auto mb-3" />, title: "Catering", desc: "Get the best food for any occasions and gatherings" },
            ].map((service, i) => (
              <div key={i}>
                {service.icon}
                <h3 className="font-bold text-gray-800 text-lg mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/services" className="btn-primary">
              Explore Our Services <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <p className="text-primary font-semibold mb-1">200+ Happy Customers</p>
              <p className="text-secondary text-sm mb-6">What our customers say about us</p>
              <div className="mb-6">
                <p className="text-gray-600 italic mb-4 text-lg">"{testimonials[testimonialIdx].text}"</p>
                <p className="font-semibold text-gray-800">{testimonials[testimonialIdx].name}</p>
                <div className="flex gap-1 mt-1">
                  {[...Array(testimonials[testimonialIdx].rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-sm" />
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setTestimonialIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                  className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  <FaChevronLeft size={12} />
                </button>
                <button
                  onClick={() => setTestimonialIdx((prev) => (prev + 1) % testimonials.length)}
                  className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  <FaChevronRight size={12} />
                </button>
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=450&fit=crop"
                alt="Happy Customer"
                className="rounded-2xl shadow-xl w-full max-w-sm object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
