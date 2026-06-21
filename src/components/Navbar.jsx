import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaFacebookF, FaTiktok, FaInstagram, FaBars, FaTimes, FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import Logo from "../assets/Logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { totalItems, subtotal } = useCart();

  const navLinks = [
    { name: "About Us", path: "/about" },
    { name: "Our Menu", path: "/menu" },
    { name: "Our Services", path: "/services" },
    { name: "Allergy Advice", path: "/allergy" },
  ];

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + "/");

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <img 
    src={Logo} 
    alt="Logo" 
    className="w-8 h-8 object-contain transition-transform group-hover:scale-105" 
  />
            <span className="text-xl font-bold text-gray-800">momos</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? "text-primary border-b-2 border-primary pb-1"
                    : "text-gray-600 hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a href="#" className="text-gray-500 hover:text-blue-600 transition-colors"><FaFacebookF size={14} /></a>
            <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors"><FaTiktok size={14} /></a>
            <a href="#" className="text-gray-500 hover:text-pink-600 transition-colors"><FaInstagram size={14} /></a>
            <Link
              to="/cart"
              className="relative flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
            >
              <FaShoppingCart size={18} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -left-2 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
              {totalItems > 0 && (
                <span className="text-sm font-semibold text-primary">₹ {subtotal}</span>
              )}
            </Link>
            <Link to="/contact" className="btn-orange text-sm py-2 px-5">Contact Us</Link>
          </div>

          <div className="flex md:hidden items-center gap-4">
            <Link to="/cart" className="relative text-gray-600">
              <FaShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              className="text-gray-600"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 mt-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block py-3 px-4 text-sm font-medium ${
                  isActive(link.path) ? "text-primary" : "text-gray-600"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/cart"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between py-3 px-4 text-sm font-medium text-gray-600"
            >
              <span>Cart ({totalItems} items)</span>
              {totalItems > 0 && <span className="text-primary font-bold">₹ {subtotal}</span>}
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block mx-4 mt-3 btn-orange text-sm py-2 text-center"
            >
              Contact Us
            </Link>
            <div className="flex gap-4 px-4 mt-4">
              <a href="#" className="text-gray-500"><FaFacebookF size={14} /></a>
              <a href="#" className="text-gray-500"><FaTiktok size={14} /></a>
              <a href="#" className="text-gray-500"><FaInstagram size={14} /></a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
