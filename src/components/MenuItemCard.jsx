import { Link } from "react-router-dom";

const MenuItemCard = ({ item, size = "md" }) => {
  const imgSize =
    size === "sm"
      ? "w-36 h-36"
      : "w-32 h-32 md:w-40 md:h-40";

  return (
    <Link
      to={`/menu/${item.slug}`}
      className="text-center group block cursor-pointer"
    >
      <div className="relative inline-block mb-4">
        <img
          src={item.img}
          alt={item.name}
          className={`${imgSize} rounded-full object-cover mx-auto shadow-md group-hover:shadow-xl transition-shadow duration-300`}
        />
        {item.badge && (
          <span
            className={`absolute top-2 right-2 ${item.badgeColor || "bg-primary"} text-white text-xs px-2 py-0.5 rounded-full`}
          >
            {item.badge}
          </span>
        )}
      </div>
      <h3 className="font-semibold text-gray-800 mb-1 text-sm md:text-base group-hover:text-primary transition-colors">
        {item.name}
      </h3>
      <p className="text-primary font-bold">₹ {item.price}</p>
    </Link>
  );
};

export default MenuItemCard;
