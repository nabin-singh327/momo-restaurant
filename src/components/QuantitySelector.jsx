import { FaMinus, FaPlus } from "react-icons/fa";

const QuantitySelector = ({ quantity, onIncrease, onDecrease, size = "md" }) => {
  const btnSize = size === "sm" ? "w-8 h-8" : "w-10 h-10";
  const textSize = size === "sm" ? "text-sm w-8" : "text-base w-10";

  return (
    <div className="inline-flex items-center gap-2 border border-gray-200 rounded-full px-1 py-1">
      <button
        type="button"
        onClick={onDecrease}
        disabled={quantity <= 1}
        className={`${btnSize} rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors`}
        aria-label="Decrease quantity"
      >
        <FaMinus size={size === "sm" ? 10 : 12} />
      </button>
      <span className={`${textSize} text-center font-semibold text-gray-800`}>
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        className={`${btnSize} rounded-full flex items-center justify-center bg-primary text-white hover:bg-primary/90 transition-colors`}
        aria-label="Increase quantity"
      >
        <FaPlus size={size === "sm" ? 10 : 12} />
      </button>
    </div>
  );
};

export default QuantitySelector;
