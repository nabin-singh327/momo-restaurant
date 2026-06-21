import { useState } from "react";
import { Link } from "react-router-dom";
import { FaTrash, FaCreditCard } from "react-icons/fa";
import QuantitySelector from "../components/QuantitySelector";
import { useCart } from "../context/CartContext";
import { ESEWA_TEST, initiateEsewaPayment } from "../utils/esewa";

const Cart = () => {
  const { items, updateQuantity, removeItem, clearCart, totalItems, subtotal } =
    useCart();
  const [paying, setPaying] = useState(false);

  const handleProceedToPayment = async () => {
    setPaying(true);
    try {
      const origin = window.location.origin;
      await initiateEsewaPayment(
        subtotal,
        `${origin}/payment/success`,
        `${origin}/payment/failure`
      );
    } catch {
      setPaying(false);
      alert("Could not start eSewa payment. Please try again.");
    }
  };

  if (items.length === 0) {
    return (
      <div className="py-20 text-center bg-white min-h-[60vh] flex flex-col items-center justify-center">
        <div className="max-w-md mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h1>
          <p className="text-gray-500 mb-8">
            Browse our delicious momos and add your favorites to the cart.
          </p>
          <Link to="/menu" className="btn-primary">
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="py-14 text-center bg-white">
        <h1 className="font-cursive text-4xl text-secondary mb-2">Your Cart</h1>
        <p className="text-gray-500">
          {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
        </p>
      </section>

      <section className="py-10 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 md:p-6 border-b border-gray-100 last:border-b-0"
              >
                <Link to={`/menu/${item.id}`} className="flex-shrink-0" title={item.name}>
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/menu/${item.id}`}
                    className="font-semibold text-gray-800 hover:text-primary transition-colors block truncate"
                  >
                    {item.name}
                  </Link>
                  <p className="text-primary font-medium text-sm">
                    ₹ {item.price} each
                  </p>
                </div>
                <QuantitySelector
                  quantity={item.quantity}
                  onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
                  onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
                  size="sm"
                />
                <p className="font-bold text-gray-800 w-20 text-right hidden sm:block">
                  ₹ {item.price * item.quantity}
                </p>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-2"
                  aria-label={`Remove ${item.name}`}
                >
                  <FaTrash size={14} />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-white rounded-2xl shadow-sm p-6 md:p-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600">Total Items</span>
              <span className="font-semibold text-gray-800">{totalItems}</span>
            </div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-semibold text-gray-800">Total Amount</span>
              <span className="text-2xl font-bold text-primary">₹ {subtotal}</span>
            </div>

            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
              <p className="text-sm font-semibold text-green-800 mb-2">
                eSewa Test Login (use on the payment page)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-green-900">
                <p><span className="font-medium">eSewa ID:</span> {ESEWA_TEST.ESEWA_ID}</p>
                <p><span className="font-medium">Password:</span> {ESEWA_TEST.PASSWORD}</p>
                <p><span className="font-medium">MPIN:</span> {ESEWA_TEST.MPIN}</p>
                <p><span className="font-medium">OTP Token:</span> {ESEWA_TEST.OTP_TOKEN}</p>
              </div>
              <p className="text-xs text-green-700 mt-2">
                You can also use IDs 9806800002–9806800005 with the same password.
              </p>
            </div>

            <button
              onClick={handleProceedToPayment}
              disabled={paying}
              className="w-full btn-orange justify-center mb-4 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <FaCreditCard />
              {paying ? "Redirecting to eSewa..." : "Proceed to Payment"}
            </button>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/menu" className="btn-primary text-center justify-center flex-1">
                Continue Shopping
              </Link>
              <button
                onClick={clearCart}
                className="px-6 py-3 rounded-full font-medium border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors flex-1"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cart;
