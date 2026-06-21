import { FaPlay, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useState } from "react";
import Subtract from "../assets/Subtract.png";

const teamMembers = [
  { role: "Head Chef", img: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300&h=350&fit=crop" },
  { role: "Assistant Chef", img: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=300&h=350&fit=crop" },
  { role: "Assistant Chef", img: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=300&h=350&fit=crop" },
];

const About = () => {
  const [teamPage, setTeamPage] = useState(0);

  return (
    <div>
      {/* Hero */}
      <section className="py-16 bg-white min-h-screen">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col lg:flex-row items-center gap-12">
      
      {/* Left Column - Text Content */}
      <div className="flex-1">
        <h1
          style={{ fontFamily: "'Dancing Script', cursive" }}
          className="text-4xl text-[#0C6967] mb-4"
        >
          About Us
        </h1>
        <p className="text-gray-400 uppercase text-xs tracking-widest mb-4 font-medium">
          WE PRIDE OURSELVES ON
        </p>
        <h2 className="text-2xl text-[#D95103] md:text-3xl font-bold mb-3">
          Our <span className="text-[#0C6967]">authentic momo recipes</span>
        </h2>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          passed down through generations
        </h2>
      </div>

      {/* Right Column - Images / Shapes */}
      {/* Changed mt-15 to mt-[60px] or mt-16 for standard compatibility */}
      <div className="flex-1 flex justify-center items-center relative mt-16">
        
        {/* Fixed top-25.25, w-97.75, and h-100 using arbitrary brackets */}
        <div className="top-[101px] w-[391px] h-[400px] relative rounded-full bg-green-900 flex items-center justify-center shadow-lg">
          {/* Internal content if any */}
        </div>
        
        {/* Fixed w-97.75 and h-150 using arbitrary brackets */}
        <img 
          src={Subtract} 
          alt="Subtract" 
          className="w-[391px] h-[600px] absolute rounded-b-full object-cover"
        />
        
      </div>
    </div>
  </div>
</section>

      {/* Video Section */}
      <section
        className="relative py-24 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&h=600&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Process behind the making</h2>
          <p className="text-gray-300 mb-8">See how we make momos that you like from only the best ingredients</p>
          <button className="flex items-center gap-3 mx-auto bg-white/20 backdrop-blur-sm border border-white/40 text-white px-6 py-3 rounded-full hover:bg-white/30 transition-all">
            <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
              <FaPlay size={10} />
            </div>
            Watch the Video
          </button>
        </div>
      </section>

      {/* Story Sections */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

          {/* Section 1 */}
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                Our momos are <span className="text-primary">made with love</span>
              </h2>
              <p className="text-gray-500 leading-relaxed">
                Every momo we make starts with the finest ingredients sourced locally. Our chefs handcraft each momo with care, kneading the dough to perfection and filling it with seasoned, flavorful stuffings. The process is meticulous, but the result is a momo that's bursting with flavor and made with pure love for our craft and our customers.
              </p>
            </div>
            <div className="flex-1 flex justify-center lg:justify-end">
              <img
                src="https://images.unsplash.com/photo-1547592180-85f173990554?w=500&h=350&fit=crop"
                alt="Chef making momos"
                className="rounded-xl shadow-lg w-full max-w-md object-cover"
              />
            </div>
          </div>

          {/* Section 2 */}
          <div className="flex flex-col-reverse lg:flex-row items-center gap-12">
            <div className="flex-1 flex justify-center lg:justify-start">
              <img
                src="https://themomocart.com/images/deep-fried-momo.jpg"
                alt="Handcrafted momos"
                className="rounded-xl shadow-lg w-full max-w-md object-cover"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                Taste the difference with <span className="text-primary">our handcrafted momos</span>
              </h2>
              <p className="text-gray-500 leading-relaxed">
                The difference is in every bite. Our handcrafted momos feature a perfectly thin yet sturdy wrapper that holds together our rich, flavorful fillings. We use traditional techniques combined with modern culinary expertise to create a momo experience unlike any other. Every batch is made fresh, ensuring optimal taste and texture.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                Our momos are the perfect <span className="text-primary">blend of tradition</span> and innovation
              </h2>
              <p className="text-gray-500 leading-relaxed">
                We honor the traditional Nepali momo recipe while infusing modern culinary techniques and flavors. Our menu is a testament to this philosophy — classic steamed momos sit alongside innovative fried and chili varieties. We believe in preserving the soul of traditional cooking while embracing new flavors that delight our diverse clientele.
              </p>
            </div>
            <div className="flex-1 flex justify-center lg:justify-end">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500&h=350&fit=crop"
                alt="Innovation in cooking"
                className="rounded-xl shadow-lg w-full max-w-md object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CEO Quote */}
      <section
        className="relative py-20 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&h=500&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-end gap-12">
            <div className="flex-1 text-white">
              <div className="text-5xl text-primary font-bold mb-4">"</div>
              <p className="text-lg leading-relaxed mb-6">
                Momo is not just about sustenance, it's about bringing people together and creating memories. At our restaurant, we strive to create a warm and inviting atmosphere where our guests can enjoy delicious momos, great company, and unforgettable experiences
              </p>
              <div>
                <p className="font-bold text-lg">Marcus Schleifer</p>
                <p className="text-gray-400 text-sm">CEO</p>
              </div>
            </div>
            <div className="flex-1 flex justify-center lg:justify-end">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=350&h=380&fit=crop"
                alt="CEO"
                className="rounded-2xl w-64 object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Meet The Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Meet The <span className="text-primary">Team</span>
            </h2>
            <p className="text-gray-400 text-sm">Our talented team members who delivers only the best results</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden group cursor-pointer shadow-lg">
                <img
                  src={member.img}
                  alt={member.role}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white font-semibold">{member.role}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 mt-8">
            <span className="text-gray-500 text-sm font-medium">01 / {teamMembers.length}</span>
            <div className="flex gap-3">
              <button className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors">
                <FaChevronLeft size={12} />
              </button>
              <button className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors">
                <FaChevronRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
