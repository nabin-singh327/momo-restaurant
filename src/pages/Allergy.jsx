import chef3Img from "../assets/chef3.png";
import bushelImg from "../assets/BRUSHES.png";
import vector1Img from "../assets/Vector1.png";
import spiceimg from "../assets/Spice.png";
import vector2img from "../assets/Vector2.png"

const ingredientGroups = [
  {
    title: "For the Dough",
    items: [
      "120 gms refined flour",
      "1/4 tsp baking powder",
      "1/2 tsp salt water (for kneading)",
    ],
  },
  {
    title: "For the Chicken Filling:",
    items: [
      "1 cup chicken (minced)",
      "1/2 cup onions, finely chopped",
      "1/4 tsp black pepper powder",
      "1 tbsp oil",
      "1/2 tsp garlic paste",
      "1/2 tsp soya sauce",
      "Salt",
      "1/4 tsp vinegar",
    ],
  },
  {
    title: "For the Vegetarian Filling:",
    items: [
      "1 cup cabbage and carrots, grated",
      "2 tbsp onions, finely chopped",
      "1/2 tsp garlic, finely chopped",
      "1 tbsp oil",
      "1/4 tsp vinegar",
      "1/2 tsp soya sauce",
      "to taste salt",
      "to taste pepper",
      "1 tbsp cornflour",
    ],
  },
  {
    title: "For Chilli Sauce:",
    items: [
      "25 gram garlic, peeled",
      "6 gms whole red chillies",
      "3 tbsp vinegar",
      "3 tbsp vinegar",
      "1 tbsp oil",
      "to taste salt",
      "to taste salt",
      "to taste sugar",
    ],
  },
];

const Allergy = () => {
  return (
    <div>
      {/* Header */}
      <section className="py-16 bg-white h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 p-10">
              <h1 className="font-cursive text-4xl text-secondary mb-4">Allergy Advices</h1>
              <p className="text-gray-400 uppercase text-xs tracking-widest font-medium mb-4">AT OUR RESTAURANT</p>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                We use only the freshest and highest quality ingredients in all our dishes,{" "}
                <span className="text-primary">and offer transparency in our ingredient labeling.</span>
              </h2>
            </div>
      
              <div className="flex-1 flex justify-center items-center relative mt-16">
        
        {/* Fixed top-25.25, w-97.75, and h-100 using arbitrary brackets */}
        <div className="top-[90px] w-[384px] h-[383.23199462890625px] relative rounded-full bg-green-900 flex items-center justify-center shadow-lg overflow-visible">
          {/* Internal content if any */}
        </div>
        
        {/* Fixed w-97.75 and h-150 using arbitrary brackets */}
        <img 
          src={chef3Img} 
          alt="Subtract" 
          className="w-[380px] h-[565px] absolute rounded-b-full"
        />
        
      </div>
             
          </div>
        </div>
      </section>

      {/* Ingredients Section */}
      <section className="py-16 bg-gray-50 relative overflow-hidden">
        <img src={vector1Img} alt="Vector 1" className="absolute top-[100px] left-[360px] w-[350px] h-[325px]" />
        <img src={spiceimg} alt="Spice" className="absolute top-[450px] left-[100px] w-[1300px] h-[590px]" />
        <img src={vector2img} alt="Vector 1" className="absolute bottom-[10px] right-[230px] w-[290px] h-[325px]" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 flex items-center gap-4">
            <img src={bushelImg} alt="Bushel" className="w-[201.86000061035156px] h-[5.550000190734863px]" />
            <h2 className="text-2xl md:text-3xl font-bold">
              Ingredient's <span className="text-primary">Used</span>
            </h2>
            <img src={bushelImg} alt="Bushel" className="w-[201.86000061035156px] h-[5.550000190734863px] rotate-180" />
          </div>

          <div className="space-y-6">
            {ingredientGroups.map((group, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-300">
                <h3 className="font-semibold text-gray-800 mb-4">{group.title}</h3>
                <ul className="space-y-2">
                  {group.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-gray-600">
                      <span className="w-4 h-4 border-2 border-primary rounded-full flex-shrink-0 flex items-center justify-center">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Allergy Advice Text */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 flex items-center gap-4 justify-center">
          <img src={bushelImg} alt="Bushel" className="w-[201.86000061035156px] h-[5.550000190734863px]" />
            <h2 className="text-2xl md:text-3xl font-bold">
              <span className="text-secondary">Allergy</span> <span className="text-primary">Advice</span>
            </h2>
            <img src={bushelImg} alt="Bushel" className="w-[201.86000061035156px] h-[5.550000190734863px] rotate-180" />
          </div>
          <div className="p-8 space-y-4 text-gray-600 leading-relaxed text-sm">
            <p>At Everest Momos, we take food allergies seriously. All our dishes are prepared in a kitchen that handles common allergens including gluten, dairy, eggs, soy, nuts, and sesame. While we take every precaution to prevent cross-contamination, we cannot guarantee that any menu item is completely allergen-free.</p>

            <p>Our momos are wrapped in wheat flour dough, making them unsuitable for those with gluten or wheat allergies. If you have a gluten intolerance or celiac disease, please inform our staff before ordering so we can advise you on the best options available.</p>

            <p>Many of our sauces and fillings contain soy sauce, garlic, and various spices. If you have a soy allergy or are sensitive to nightshades, please let us know. Our chefs can often prepare modified versions of dishes upon request, though we cannot guarantee complete separation in our kitchen environment.</p>

            <p>For customers with nut allergies, please be aware that some of our dishes may be prepared with nut-based oils or in proximity to nuts. We strongly recommend informing our staff of any nut allergies before placing your order so we can take additional precautions.</p>

            <p>We believe in full transparency about our ingredients. Our menu clearly marks dishes that are vegetarian, vegan, and contain major allergens. We regularly update our allergen information as recipes change. If you need the most current allergen details for a specific dish, please ask to speak with our kitchen manager.</p>

            <p>If you experience any adverse reaction after consuming our food, please seek immediate medical attention and inform our management so we can investigate and prevent similar incidents in the future. Your health and safety are our top priorities, and we are committed to providing a safe dining experience for all our guests.</p>
          </div>
        </div>
      </section>

      {/* QR Code */}
      <section className="py-10 bg-gray-50">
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
    </div>
  );
};

export default Allergy;
