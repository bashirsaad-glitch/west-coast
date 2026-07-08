import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Flame, CupSoda, Utensils, IceCream, AlertCircle } from 'lucide-react';

export default function Menu() {
  const [activeTab, setActiveTab] = useState('Coffee');

  const categories = [
    { id: 'Coffee', label: 'Coffee Classics', icon: <Coffee className="w-4 h-4" /> },
    { id: 'Blends', label: 'Blends & Shakes', icon: <Flame className="w-4 h-4" /> },
    { id: 'Mocktails', label: 'Mocktails & Drinks', icon: <CupSoda className="w-4 h-4" /> },
    { id: 'Kitchen', label: 'From The Kitchen', icon: <Utensils className="w-4 h-4" /> },
    { id: 'Desserts', label: 'Desserts', icon: <IceCream className="w-4 h-4" /> },
  ];

  const menuData = {
    'Coffee': [
      // The Classics
      { name: 'Espresso', price: 'Rs. 400', desc: 'Classic double shot of rich, concentrated Arabica espresso.', group: 'The Classics' },
      { name: 'Americano (Hot / Iced)', price: 'Rs. 450', desc: 'Bold espresso shots balanced with hot or chilled water.', group: 'The Classics' },
      { name: 'Cortado', price: 'Rs. 450', desc: 'Equal parts double shot espresso and warm microfoamed milk.', group: 'The Classics' },
      { name: 'Flat White', price: 'Rs. 649', desc: 'Velvety microfoam poured over double ristretto shots.', group: 'The Classics' },
      { name: 'Cappuccino', price: 'Rs. 649', desc: 'Espresso topped with a thick, luxurious layer of steamed milk foam.', group: 'The Classics' },
      { name: 'Latte', price: 'Rs. 649', desc: 'Rich espresso blended with silky steamed milk and light foam.', group: 'The Classics' },
      
      // Flavoured Coffee (Custom Multi-price Rendering)
      { 
        name: 'Caramel Latte', 
        prices: { hotSmall: '649', hotLarge: '749', iced: '749' }, 
        desc: 'Espresso and steamed milk infused with rich, sweet caramel syrup.', 
        group: 'Flavoured Coffee' 
      },
      { 
        name: 'Vanilla Latte', 
        prices: { hotSmall: '649', hotLarge: '749', iced: '749' }, 
        desc: 'Smooth espresso combined with aromatic French vanilla syrup.', 
        group: 'Flavoured Coffee' 
      },
      { 
        name: 'Honey Cinnamon Latte', 
        prices: { hotSmall: '649', hotLarge: '749', iced: '749' }, 
        desc: 'A warm, comforting blend of espresso, natural honey, and ground cinnamon.', 
        group: 'Flavoured Coffee' 
      },
      { 
        name: 'Hazelnut Latte', 
        prices: { hotSmall: '649', hotLarge: '749', iced: '749' }, 
        desc: 'Rich, nutty roasted hazelnut flavor combined with fresh espresso.', 
        group: 'Flavoured Coffee' 
      },
      { 
        name: 'Spanish Latte', 
        prices: { hotSmall: '749', hotLarge: '849', iced: '849' }, 
        desc: 'Sweet condensed milk, espresso, and creamy steamed milk.', 
        group: 'Flavoured Coffee' 
      },
      { 
        name: 'Cafe Mocha', 
        prices: { hotSmall: '699', hotLarge: '749', iced: '749' }, 
        desc: 'Decadent chocolate syrup, espresso shots, and microfoamed milk.', 
        group: 'Flavoured Coffee' 
      },
      { 
        name: 'Tiramisu Latte', 
        prices: { hotSmall: '749', hotLarge: '849', iced: '849' }, 
        desc: 'Liquid dessert in a cup: espresso layered with cocoa and tiramisu mascarpone notes.', 
        group: 'Flavoured Coffee' 
      },
      { 
        name: 'Dates Iced Latte', 
        prices: { iced: '749' }, 
        desc: 'Chilled latte naturally sweetened with pure date syrup. A Middle Eastern signature.', 
        group: 'Flavoured Coffee' 
      },

      // NOT Coffee
      { name: 'Dark Hot Chocolate', price: 'Rs. 549', desc: 'Luxurious melted dark chocolate whisked with hot milk.', group: 'NOT Coffee' },
      { name: 'Velvet Hot Chocolate', price: 'Rs. 649', desc: 'Creamy, sweet white-chocolate cocoa with a rich velvet finish.', group: 'NOT Coffee' },
    ],
    'Blends': [
      // Blended Espresso
      { name: 'West Coast Special Blended', price: 'Rs. 899', desc: 'Our flagship blended ice espresso, whipped cream, chocolate swirls.', group: 'Blended Espresso' },
      { name: 'Caramel Crunch Blended', price: 'Rs. 849', desc: 'Ice-blended espresso, caramel drizzle, and buttery crunchy bits.', group: 'Blended Espresso' },
      { name: 'Vanilla Cloud Espresso', price: 'Rs. 849', desc: 'Smooth double-blended vanilla milkshake topped with a hot espresso shot.', group: 'Blended Espresso' },
      { name: 'Hazelnut Espresso Blend', price: 'Rs. 849', desc: 'Nutty hazelnut ice blend combined with espresso and whipped cream.', group: 'Blended Espresso' },

      // Smoothies
      { name: 'Mad Mango Smoothie (Seasonal)', price: 'Rs. 549', desc: 'Creamy blend of fresh local mangoes, ice, and sweet yogurt.', group: 'Fruit Smoothies' },
      { name: 'Strawberry Energy Smoothie', price: 'Rs. 649', desc: 'Antioxidant-rich strawberry blend crafted for a clean energy lift.', group: 'Fruit Smoothies' },
      { name: 'Blueberry Smoothie', price: 'Rs. 649', desc: 'Fresh blueberries, creamy milk, Greek yogurt base, blended smooth.', group: 'Fruit Smoothies' },
      { name: 'Banana & Dates Smoothie', price: 'Rs. 549', desc: 'Nutritious blend of ripe bananas and sweet dates, rich in natural fibers.', group: 'Fruit Smoothies' },
      { name: 'Peanut Butter Smoothie', price: 'Rs. 699', desc: 'Creamy peanut butter, banana, oats, milk, and honey blended to perfection.', group: 'Fruit Smoothies' },

      // Ice Cream Shakes
      { name: 'Lotus Shake', price: 'Rs. 949', desc: 'Thick vanilla gelato blended with Lotus Biscoff spread and crumbs.', group: 'Ice Cream Shakes' },
      { name: 'Oreo Shake', price: 'Rs. 699', desc: 'Blended Oreos, rich chocolate syrup, and fresh vanilla bean ice cream.', group: 'Ice Cream Shakes' },
      { name: 'Chocolate Shake', price: 'Rs. 649', desc: 'Decadent chocolate fudge gelato blended with fresh organic milk.', group: 'Ice Cream Shakes' },
      { name: 'Vanilla Shake', price: 'Rs. 649', desc: 'Creamy vanilla bean shake made with house-crafted gelato.', group: 'Ice Cream Shakes' },
      { name: 'Strawberry Shake', price: 'Rs. 649', desc: 'Sweet summer strawberries blended with vanilla gelato.', group: 'Ice Cream Shakes' },
    ],
    'Mocktails': [
      // Mocktails & Mojitos
      { name: 'Pina Colada', price: 'Rs. 749', desc: 'Classic tropical blend of sweet pineapple juice and creamy coconut milk.', group: 'Mocktails & Mojitos' },
      { name: 'Blueberry Burst', price: 'Rs. 699', desc: 'Blueberry puree, club soda, fresh mint leaves, and lime juice splash.', group: 'Mocktails & Mojitos' },
      { name: 'Mint Margarita', price: 'Rs. 450', desc: 'Ice-crushed mocktail featuring fresh mint leaves, lime juice, and soda.', group: 'Mocktails & Mojitos' },
      { name: 'Peach Mojito', price: 'Rs. 649', desc: 'Muddled fresh mint, lime, sweet peach slices, topped with sparkling water.', group: 'Mocktails & Mojitos' },
      { name: 'Strawberry Mojito', price: 'Rs. 649', desc: 'Refreshing blend of muddled strawberries, mint, lime, and club soda.', group: 'Mocktails & Mojitos' },
      { name: 'Lime Mint Mojito', price: 'Rs. 599', desc: 'Classic mojito with zesty lime, fresh spearmint, sugar, and sparkling water.', group: 'Mocktails & Mojitos' },
      { name: 'Blueberry Mojito', price: 'Rs. 649', desc: 'Fresh blueberries, mint, lime juice, simple syrup, and carbonated water.', group: 'Mocktails & Mojitos' },
      { name: 'Mixberry Bliss', price: 'Rs. 649', desc: 'A celebratory medley of wild berries, muddled mint, lime, and sparkling soda.', group: 'Mocktails & Mojitos' },

      // Sparkling Iced Tea
      { name: 'Peach Iced Tea', price: 'Rs. 749', desc: 'Chilled brewed black tea flavored with sweet peach juice, served over ice.', group: 'Sparkling Iced Tea' },
      { name: 'Green Apple Iced Tea', price: 'Rs. 749', desc: 'Crisp green apple syrup combined with iced tea and lime juice.', group: 'Sparkling Iced Tea' },

      // Drinks
      { name: 'Fresh Lime', price: 'Rs. 249', desc: 'Freshly squeezed lime juice served with water or carbonated soda.', group: 'Table Drinks' },
      { name: 'Murree Sparkling Water', price: 'Rs. 200', desc: 'Premium carbonated sparkling mineral water.', group: 'Table Drinks' },
      { name: 'Soft Drink', price: 'Rs. 150', desc: 'Chilled selection of popular carbonated beverages.', group: 'Table Drinks' },
      { name: 'Mineral Water', price: 'Rs. 100', desc: 'Pure bottled drinking water.', group: 'Table Drinks' },
    ],
    'Kitchen': [
      // Sandwich
      { name: 'Grilled Chicken Sandwich', price: 'Rs. 849', desc: 'Seared chicken breast, crisp lettuce, tomatoes, cheese, served with fries.', group: 'Gourmet Sandwiches' },
      { name: 'Club House Sandwich', price: 'Rs. 999', desc: 'Triple-decker stacked with chicken, fried egg, cheese, mayonnaise, and fries.', group: 'Gourmet Sandwiches' },
      { name: 'Mocktail Sandwich', price: 'Rs. 999', desc: 'Signature sandwich packed with marinated shredded chicken and house dressing.', group: 'Gourmet Sandwiches' },

      // Burger
      { name: 'Smokey Grilled Burger', price: 'Rs. 699', desc: 'Flame-grilled chicken breast patty, melted cheddar, lettuce, smokey BBQ glaze.', group: 'Premium Burgers' },
      { name: 'Peshawar Express Burger', price: 'Rs. 899', desc: 'Artisanal fusion patty, traditional spices, lettuce, signature green chutney sauce.', group: 'Premium Burgers' },

      // Wrap
      { name: 'The Dark Wrap', price: 'Rs. 749', desc: 'Tortilla wrap stuffed with spicy dark-charcoal grilled chicken, veggies, and sauce.', group: 'Tasty Wraps' },
      { name: 'Peri Peri Wrap', price: 'Rs. 999', desc: 'Grilled chicken strips coated in fiery Peri Peri sauce, wrapped with crunchy greens.', group: 'Tasty Wraps' },

      // Shawarma
      { name: 'Grilled Shawarma', price: 'Rs. 599', desc: 'Thinly sliced grilled chicken wrapped in soft pita, pickles, and garlic sauce.', group: 'Middle Eastern Shawarma' },
      { name: 'Chicken Shawarma', price: 'Rs. 549', desc: 'Classic chicken shawarma with traditional tahini, wrapped in pita bread.', group: 'Middle Eastern Shawarma' },

      // Fries
      { name: 'BBQ Loaded Fries', price: 'Rs. 649', desc: 'Crispy fries topped with shredded BBQ chicken, melted cheese, and green onions.', group: 'Gourmet Fries' },
      { name: 'Regular Fries', price: 'Rs. 349', desc: 'Crispy golden potato fries, seasoned with a sprinkle of sea salt.', group: 'Gourmet Fries' },
    ],
    'Desserts': [
      { name: 'Lotus Cake', price: 'Rs. 549', desc: 'Double layer sponge cake layered with creamy Lotus biscoff frosting.', group: 'Artisanal Desserts' },
      { name: 'Chocolate Fudge Cake', price: 'Rs. 499', desc: 'Decadent moist chocolate sponge cake covered in rich fudge ganache.', group: 'Artisanal Desserts' },
      { name: 'Chocolate Brownie', price: 'Rs. 549', desc: 'Warm fudge brownie topped with chocolate chips and chocolate syrup.', group: 'Artisanal Desserts' },
    ]
  };

  // Helper to render price options for flavoured coffees
  const renderPrices = (item) => {
    if (item.prices) {
      return (
        <div className="flex flex-col items-end space-y-1 font-body text-[10px] text-caramel">
          {item.prices.hotSmall && (
            <span className="bg-caramel/10 border border-caramel/20 px-2 py-0.5 rounded">
              S: Rs. {item.prices.hotSmall}
            </span>
          )}
          {item.prices.hotLarge && (
            <span className="bg-caramel/10 border border-caramel/20 px-2 py-0.5 rounded">
              L: Rs. {item.prices.hotLarge}
            </span>
          )}
          {item.prices.iced && (
            <span className="bg-caramel/20 border border-caramel/40 px-2 py-0.5 rounded text-warmwhite font-semibold">
              Iced: Rs. {item.prices.iced}
            </span>
          )}
        </div>
      );
    }
    return (
      <span className="font-body text-sm font-bold text-caramel tracking-wider whitespace-nowrap bg-caramel/10 px-3 py-1 rounded-md border border-caramel/20">
        {item.price}
      </span>
    );
  };

  return (
    <section id="menu" className="py-24 bg-espresso text-warmwhite relative overflow-hidden">
      {/* Ambient gradient glows */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-caramel/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-coffee/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-accent text-lg tracking-[0.25em] text-caramel italic uppercase">
            Official Menu
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight mt-3 text-warmwhite">
            Explore Our Selection
          </h2>
          <p className="font-body text-sm font-light text-cream/70 mt-4 tracking-wide">
            Prepared fresh to order. Indulge in our classic coffees, cold shakes, tropical refreshers, and gourmet kitchen bites.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center space-x-2 font-body text-xs font-semibold tracking-widest uppercase px-6 py-3 rounded-full transition-all duration-300 ${
                activeTab === cat.id
                  ? 'bg-gradient-to-r from-coffee to-caramel text-warmwhite shadow-lg shadow-caramel/15'
                  : 'bg-warmwhite/5 hover:bg-warmwhite/10 text-cream/80 border border-warmwhite/10'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-12"
            >
              {/* Grouping items by subheadings (Classics vs Flavoured, etc.) */}
              {Object.entries(
                menuData[activeTab].reduce((groups, item) => {
                  const val = item.group || 'Highlights';
                  groups[val] = groups[val] || [];
                  groups[val].push(item);
                  return groups;
                }, {})
              ).map(([groupName, items]) => (
                <div key={groupName} className="space-y-6">
                  {/* Sub-Group Header */}
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-caramel border-b border-warmwhite/10 pb-2 tracking-wide">
                    {groupName}
                  </h3>
                  
                  {/* Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {items.map((item, idx) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05, duration: 0.4 }}
                        className="relative group p-6 rounded-2xl bg-warmwhite/[0.03] border border-warmwhite/5 hover:border-caramel/30 hover:bg-warmwhite/[0.05] transition-all duration-300 shadow-xl overflow-hidden hover:-translate-y-1"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-caramel/0 via-caramel/0 to-caramel/[0.02] group-hover:to-caramel/[0.05] transition-all duration-300 pointer-events-none" />
                        
                        <div className="flex justify-between items-start">
                          <h4 className="font-heading text-base md:text-lg font-semibold text-warmwhite group-hover:text-caramel transition-colors">
                            {item.name}
                          </h4>
                          {renderPrices(item)}
                        </div>

                        <p className="font-body text-xs font-light text-cream/70 mt-3 leading-relaxed">
                          {item.desc}
                        </p>

                        <div className="mt-5 pt-4 border-t border-warmwhite/5 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <span className="font-accent text-[9px] text-caramel tracking-widest uppercase">
                            The Dark Bean House
                          </span>
                          <span className="text-[9px] text-cream/40">Fresh Ingredients</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footnotes */}
        <div className="mt-16 pt-8 border-t border-warmwhite/5 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6 text-cream/50">
          <p className="font-body text-xs tracking-wider">
            *All prices are inclusive of GST*
          </p>
          <div className="flex items-center space-x-3 max-w-md">
            <AlertCircle className="w-5 h-5 text-caramel flex-shrink-0" />
            <p className="font-body text-[10px] leading-normal tracking-wide text-left">
              <strong>Food Allergy Notice:</strong> If you have a food allergy or a special dietary requirement, please inform the order taker or staff member.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
