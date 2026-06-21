import { Link } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaYoutube, FaInstagram, FaTiktok } from "react-icons/fa";
import Logo from "../assets/Logo.png";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
          <Link to="/" className="flex items-center gap-2">
            <img 
    src={Logo} 
    alt="Logo" 
    className="w-8 h-8 object-contain transition-transform group-hover:scale-105" 
  />
            <span className="text-xl font-bold text-gray-800">momos</span>
          </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Elit sem tempor egestas molestie. Volutpat quis egestas porttitor turpis sit in. Lorem nunc nullam morbi urna amet suspendisse nullam ac vivamus.
            </p>
          </div>

          {/* Momos Links */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">momos</h4>
            <ul className="space-y-2">
              {[
                { name: "About Us", path: "/about" },
                { name: "Our Menu", path: "/menu" },
                { name: "Our Services", path: "/services" },
                { name: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-500 hover:text-primary text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legals */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Legals</h4>
            <ul className="space-y-2">
              {["Terms & Conditions", "Privacy Policy", "Support"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-primary text-sm transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Follow Us</h4>
            <div className="grid grid-cols-3 gap-3 max-w-[120px]">
              {[
                { icon: <FaFacebookF />, color: "hover:bg-blue-600" },
                { icon: <FaLinkedinIn />, color: "hover:bg-blue-700" },
                { icon: <FaTwitter />, color: "hover:bg-sky-500" },
                { icon: <FaYoutube />, color: "hover:bg-red-600" },
                { icon: <FaInstagram />, color: "hover:bg-pink-600" },
                { icon: <FaTiktok />, color: "hover:bg-gray-800" },
              ].map((social, i) => (
                <a
                  key={i}
                  href="#"
                  className={`w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:text-white transition-all duration-300 text-sm ${social.color}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 mt-10 pt-6 text-center">
          <p className="text-gray-400 text-sm">Copyright ©2023 Everest Momo Pvt Ltd. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
