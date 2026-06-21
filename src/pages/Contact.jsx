import { useState } from "react";
import { FaMapMarkerAlt, FaPhone, FaClock } from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", service: "", phone: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! We'll get back to you soon.");
    setForm({ firstName: "", lastName: "", email: "", service: "", phone: "", message: "" });
  };

  return (
    <div>
      {/* Header */}
      <section className="py-12 text-center bg-white">
        <h1 className="font-cursive text-4xl text-secondary mb-2">Our Contact</h1>
        <p className="text-gray-400 uppercase text-xs tracking-widest font-medium mb-2">GET IN TOUCH</p>
        <h2 className="text-2xl md:text-3xl font-bold">
          Our <span className="text-primary">Friendly Team</span> would love to hear from you
        </h2>
      </section>

      {/* Info Cards */}
      <section className="py-6 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Location */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-3">
                <FaMapMarkerAlt className="text-primary" />
                <span className="font-semibold text-gray-700 uppercase text-xs tracking-wider">Location</span>
              </div>
              <p className="text-gray-600 text-sm">New Baneshwor -41201,<br />Kathmandu, Bagmati, Nepal</p>
            </div>

            {/* Phone */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-3">
                <FaPhone className="text-primary" />
                <span className="font-semibold text-gray-700 uppercase text-xs tracking-wider">Phone</span>
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <p><span className="font-medium">Mobile:</span> (+977) 980 5689789</p>
                <p>(+977) 9841 275897</p>
                <p><span className="font-medium">Tel:</span> 01-4763972</p>
              </div>
            </div>

            {/* Service Time */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-3">
                <FaClock className="text-primary" />
                <span className="font-semibold text-gray-700 uppercase text-xs tracking-wider">Service Time</span>
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <div className="flex justify-between">
                  <span className="font-medium">MON - FRI</span>
                  <span>8 am - 8 pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">SAT - SUN</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map + Form */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Map */}
            <div className="flex-1 rounded-xl overflow-hidden shadow-lg min-h-[400px]">
              <iframe
                title="Restaurant Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.4638548085595!2d85.33803631744384!3d27.69498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190e5fc00001%3A0x5b12c09bd11e1e27!2sNew%20Baneshwor%2C%20Kathmandu%2044600!5e0!3m2!1sen!2snp!4v1680000000000!5m2!1sen!2snp"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>

            {/* Form */}
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">
                Contact <span className="text-primary">Us</span>
              </h2>
              <p className="text-gray-500 text-sm mb-6">If you have any queries, send us a message. Our Friendly team would love to hear from you</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">First Name</label>
                    <input
                      type="text"
                      value={form.firstName}
                      onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-secondary transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Last Name</label>
                    <input
                      type="text"
                      value={form.lastName}
                      onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-secondary transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">What can we do for you</label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-secondary transition-colors text-gray-500"
                  >
                    <option value="">Choose</option>
                    <option value="dine-in">Dine In</option>
                    <option value="takeaway">Takeaway</option>
                    <option value="catering">Catering</option>
                    <option value="private-party">Private Party</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-secondary transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Phone Number</label>
                  <div className="flex gap-2">
                    <div className="flex items-center border border-gray-200 rounded-lg px-3 py-2.5 text-sm gap-1 min-w-[90px]">
                      <span>🇳🇵</span>
                      <span className="text-gray-500">+977</span>
                    </div>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-secondary transition-colors"
                      placeholder="980 000 0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Message</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-secondary transition-colors resize-none"
                    placeholder="Your message here..."
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary w-full justify-center">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
