import { Link } from "react-router-dom";
import { FaTimesCircle } from "react-icons/fa";

const PaymentFailure = () => {
  return (
    <div className="py-20 bg-white min-h-[60vh] flex items-center justify-center">
      <div className="max-w-md mx-auto px-4 text-center">
        <FaTimesCircle className="text-red-500 text-6xl mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Payment Failed</h1>
        <p className="text-gray-500 mb-8">
          Your eSewa payment was not completed. Your cart items are still saved — you can try again.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/cart" className="btn-orange justify-center">
            Back to Cart
          </Link>
          <Link to="/menu" className="btn-primary justify-center">
            Browse Menu
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailure;
