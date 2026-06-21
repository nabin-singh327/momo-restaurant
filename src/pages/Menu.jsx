import MenuItemCard from "../components/MenuItemCard";
import { getMenuByCategory } from "../data/menu";

const MenuSection = ({ title, items, color }) => (
  <div className="mb-16">
    <div className="flex items-center gap-4 mb-8">
      <div className="flex-1 h-px bg-gray-200"></div>
      <h2 className={`text-2xl md:text-3xl font-bold ${color}`}>{title}</h2>
      <div className="flex-1 h-px bg-gray-200"></div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((item) => (
        <div key={item.id}>
          <MenuItemCard item={item} />
          <p className="text-gray-400 text-xs mt-1 px-2 text-center line-clamp-2">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  </div>
);

const Menu = () => {
  return (
    <div>
      <section className="py-14 text-center bg-white">
        <h1 className="font-cursive text-4xl text-secondary mb-4">Our Menu</h1>
        <h2 className="text-xl md:text-2xl font-bold text-primary mb-2">Our menu is more than just momos,</h2>
        <p className="text-gray-600 font-medium">with a variety of dishes to cater to all tastes and preferences.</p>
      </section>

      <section className="py-8 bg-gray-50">
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="border-2 border-dashed border-secondary/30 rounded-2xl p-8">
            <h3 className="text-secondary font-semibold mb-1">Scan the QR code</h3>
            <p className="text-gray-400 text-sm mb-4">You can also check the allergy advices using your phone as well</p>
            <div className="flex justify-center mb-3">
              <div className="w-32 h-32 bg-white border border-gray-200 rounded-xl flex items-center justify-center shadow-sm">
                <svg viewBox="0 0 100 100" className="w-24 h-24">
                  <rect x="5" y="5" width="35" height="35" fill="none" stroke="black" strokeWidth="5"/>
                  <rect x="60" y="5" width="35" height="35" fill="none" stroke="black" strokeWidth="5"/>
                  <rect x="5" y="60" width="35" height="35" fill="none" stroke="black" strokeWidth="5"/>
                  <rect x="15" y="15" width="15" height="15" fill="black"/>
                  <rect x="70" y="15" width="15" height="15" fill="black"/>
                  <rect x="15" y="70" width="15" height="15" fill="black"/>
                  <rect x="55" y="55" width="5" height="5" fill="black"/>
                  <rect x="65" y="55" width="5" height="5" fill="black"/>
                  <rect x="75" y="55" width="20" height="5" fill="black"/>
                  <rect x="55" y="65" width="5" height="5" fill="black"/>
                  <rect x="70" y="65" width="5" height="5" fill="black"/>
                  <rect x="55" y="75" width="20" height="5" fill="black"/>
                  <rect x="80" y="70" width="15" height="5" fill="black"/>
                  <rect x="80" y="80" width="15" height="15" fill="black"/>
                </svg>
              </div>
            </div>
            <p className="text-gray-500 text-sm font-medium">📱 SCAN ME!</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 md:p-10">
            <MenuSection title="BUFF MOMO's" items={getMenuByCategory("Buff")} color="text-primary" />
            <MenuSection title="CHICKEN MOMO's" items={getMenuByCategory("Chicken")} color="text-primary" />
            <MenuSection title="VEG MOMO's" items={getMenuByCategory("Veg")} color="text-secondary" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Menu;
