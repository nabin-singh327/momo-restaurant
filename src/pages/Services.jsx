import { Link } from "react-router-dom";
import { FaPlay, FaArrowRight } from "react-icons/fa";
import { GiCookingPot, GiBalloons } from "react-icons/gi";
import { MdRestaurantMenu } from "react-icons/md";
import chef3Img from "../assets/chef3.png";

const services = [
  {
    icon: <GiBalloons size={40} className="text-primary" />,
    title: "Private Party",
    description: "Make your celebrations unforgettable with our exclusive private party catering. We provide customized momo menus for birthdays, anniversaries, corporate events, and more. Our dedicated team ensures every detail is perfect.",
    img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=500&h=350&fit=crop",
    reverse: false,
  },
  {
    icon: <MdRestaurantMenu size={40} className="text-primary" />,
    title: "Catering",
    description: "Our professional catering service brings the best of Everest Momos to your events. Whether it's a small gathering or a large banquet, we deliver fresh, delicious momos with impeccable service.",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&h=350&fit=crop",
    reverse: true,
  },
];

const Services = () => {
  return (
    <div>
      {/* Hero */}
      <section className="py-16 bg-white h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 p-10">
              <h1 className="font-cursive text-4xl text-secondary mb-4">Our Services</h1>
              <p className="text-gray-400 uppercase text-xs tracking-widest font-medium mb-4">KNOWING OUR CUSTOMERS NEEDS</p>
              <h2 className="text-xl md:text-2xl font-bold text-primary mb-2">We're more than just momos.</h2>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800">We're a full-service dining experience.</h2>
            </div>
            <div className="flex-1 flex justify-center">
            <div className="flex-1 flex justify-center items-center relative mt-16">
        
        {/* Fixed top-25.25, w-97.75, and h-100 using arbitrary brackets */}
        <div className="top-[90px] w-[384px] h-[383.23199462890625px] relative rounded-full bg-green-900 flex items-center justify-center shadow-lg overflow-visible">
          {/* Internal content if any */}
        </div>
        
        {/* Fixed w-97.75 and h-150 using arbitrary brackets */}
        <img 
          src={chef3Img} 
          alt="Subtract" 
          className="w-[380px] h-[565px] absolute rounded-b-full"
        />
        
      </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video */}
      <section
        className="relative py-24 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1400&h=500&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-black/65"></div>
        <div className="relative z-10 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Dine With Us</h2>
          <p className="text-gray-300 mb-8">Enjoy our momos in the comfort of your own home with our delivery services.</p>
          <button className="flex items-center gap-3 mx-auto bg-white/20 backdrop-blur-sm border border-white/40 text-white px-6 py-3 rounded-full hover:bg-white/30 transition-all">
            <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
              <FaPlay size={10} />
            </div>
            Watch the Video
          </button>
        </div>
      </section>

      {/* Service Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {services.map((service, i) => (
            <div
              key={i}
              className={`flex flex-col ${service.reverse ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-8`}
            >
              {/* Content */}
              <div className="flex-1 p-8">
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed mb-6">{service.description}</p>
                <div className="border border-gray-200 rounded-xl p-4 flex items-center gap-4">
                  <div>
                    <p className="font-semibold text-secondary text-sm mb-1">Scan the QR code</p>
                    <p className="text-gray-400 text-xs">You can also check about the service</p>
                  </div>
                  <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 100 100" className="w-16 h-16">
                      <rect x="10" y="10" width="30" height="30" fill="none" stroke="black" strokeWidth="5"/>
                      <rect x="60" y="10" width="30" height="30" fill="none" stroke="black" strokeWidth="5"/>
                      <rect x="10" y="60" width="30" height="30" fill="none" stroke="black" strokeWidth="5"/>
                      <rect x="20" y="20" width="10" height="10" fill="black"/>
                      <rect x="70" y="20" width="10" height="10" fill="black"/>
                      <rect x="20" y="70" width="10" height="10" fill="black"/>
                      <rect x="60" y="60" width="5" height="5" fill="black"/>
                      <rect x="70" y="60" width="5" height="5" fill="black"/>
                      <rect x="80" y="60" width="10" height="5" fill="black"/>
                      <rect x="60" y="70" width="5" height="5" fill="black"/>
                      <rect x="75" y="70" width="5" height="5" fill="black"/>
                      <rect x="60" y="80" width="15" height="10" fill="black"/>
                      <rect x="80" y="75" width="10" height="15" fill="black"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Image with carousel dots */}
              <div className="flex-1">
                <div className="relative rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-64 lg:h-80 object-cover"
                  />
                  <div className="absolute bottom-4 right-4 flex gap-1.5">
                    {[0,1,2,3].map((dot) => (
                      <div key={dot} className={`w-2 h-2 rounded-full ${dot === 0 ? "bg-white" : "bg-white/50"}`}></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Service Icons */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {[
              { icon: <GiCookingPot size={48} className="text-primary mx-auto mb-3" />, title: "Quality Food", desc: "Only the best food with top quality products and ingredients" },
              { icon: <GiBalloons size={48} className="text-primary mx-auto mb-3" />, title: "Private Party", desc: "Get the best food for all your private parties and gatherings" },
              { icon: <MdRestaurantMenu size={48} className="text-primary mx-auto mb-3" />, title: "Catering", desc: "Get the best food for any occasions and gatherings" },
            ].map((s, i) => (
              <div key={i}>
                {s.icon}
                <h3 className="font-bold text-gray-800 text-lg mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/contact" className="btn-primary">
              Explore Our Services <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-2 border-dashed border-secondary/30 rounded-2xl p-10 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Got any Queries?</h2>
            <p className="text-gray-500 mb-6">If you have any queries, send us a message. Our Friendly team would love to hear from you</p>
            <Link to="/contact" className="btn-primary inline-flex">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
