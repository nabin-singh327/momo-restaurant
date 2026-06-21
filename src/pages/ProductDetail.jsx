import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaShoppingCart } from "react-icons/fa";
import QuantitySelector from "../components/QuantitySelector";
import MenuItemCard from "../components/MenuItemCard";
import { useCart } from "../context/CartContext";
import { getMenuByCategory, getMenuItemBySlug } from "../data/menu";

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const product = getMenuItemBySlug(slug);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Product not found</h1>
        <Link to="/menu" className="btn-primary">
          Back to Menu
        </Link>
      </div>
    );
  }

  const relatedItems = getMenuByCategory(product.category)
    .filter((item) => item.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div>
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-gray-500 hover:text-primary mb-8 transition-colors"
          >
            <FaArrowLeft size={14} />
            Back
          </button>

          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-shrink-0 mx-auto lg:mx-0">
              <div className="relative">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover shadow-xl"
                />
                {product.badge && (
                  <span
                    className={`absolute top-4 right-4 ${product.badgeColor || "bg-primary"} text-white text-sm px-3 py-1 rounded-full`}
                  >
                    {product.badge}
                  </span>
                )}
              </div>
            </div>

            <div className="flex-1">
              <p className="text-secondary text-sm font-medium uppercase tracking-wider mb-2">
                {product.category} Momo
              </p>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
                {product.name}
              </h1>
              <p className="text-2xl font-bold text-primary mb-6">
                ₹ {product.price}
              </p>
              <p className="text-gray-600 leading-relaxed mb-8 max-w-xl">
                {product.description}
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
                <div>
                  <p className="text-sm text-gray-500 mb-2">Quantity</p>
                  <QuantitySelector
                    quantity={quantity}
                    onIncrease={() => setQuantity((q) => q + 1)}
                    onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
                  />
                </div>
                <div className="text-sm text-gray-500">
                  <p>Subtotal</p>
                  <p className="text-xl font-bold text-gray-800">
                    ₹ {product.price * quantity}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleAddToCart}
                  className="btn-orange flex items-center justify-center gap-2"
                >
                  <FaShoppingCart />
                  {added ? "Added to Cart!" : "Add to Cart"}
                </button>
                <Link to="/cart" className="btn-primary text-center justify-center">
                  View Cart
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedItems.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
              More from <span className="text-primary">{product.category}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {relatedItems.map((item) => (
                <MenuItemCard key={item.id} item={item} size="sm" />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
