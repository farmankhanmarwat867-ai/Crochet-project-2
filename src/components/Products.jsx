import { Heart, ShoppingBag } from "lucide-react";

const collection = [
  {
    id: 1,
    name: "Potted Lavender Bloom",
    price: "2,250",
    category: "Potted Plants",
    img: "https://nigaarish.com/cdn/shop/files/IMG_6471_1.jpg?v=1734086812",
  },
  {
    id: 2,
    name: "Single Stem Sunbeam Sunflower",
    price: "850",
    category: "Single Stems",
    img: "https://nigaarish.com/cdn/shop/files/IMG_6257_1.jpg?v=1770377404",
  },
  {
    id: 3,
    name: "The 'Aura' Lily Bouquet",
    price: "4,800",
    category: "Bouquets",
    img: "https://nigaarish.com/cdn/shop/files/IMG_6254_1.jpg?v=1770377404",
  },
  {
    id: 4,
    name: "Crochet Flower Bouquet",
    price: "1,950",
    category: "Bundles",
    img: "https://nigaarish.com/cdn/shop/files/WhatsAppImage2025-11-03at5.19.40PM_1.jpg?v=1762408152",
  },
  {
    id: 5,
    name: "Handmade White Jasmine Gajra",
    price: "1,100",
    category: "Traditional",
    img: "https://nigaarish.com/cdn/shop/files/IMG_5170_1_1.jpg?v=1770102000",
  },
  {
    id: 6,
    name: "Mini Crochet Succulent",
    price: "1,500",
    category: "Potted Plants",
    img: "https://nigaarish.com/cdn/shop/files/IMG_7769.jpg?v=1746209037",
  },
];

const Products = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-4">
          <h2 className="text-4xl font-playfair italic text-[#2D2D2D]">
            Crocheted Flowers
          </h2>
          <div className="flex gap-4 text-[10px] uppercase tracking-widest font-bold text-gray-400">
            <button className="border-b border-[#b5838d] text-[#b5838d] pb-1">
              All Products
            </button>
            <button className="hover:text-[#b5838d] transition-colors pb-1">
              Stems
            </button>
            <button className="hover:text-[#b5838d] transition-colors pb-1">
              Potted
            </button>
            <button className="hover:text-[#b5838d] transition-colors pb-1">
              Bouquets
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {collection.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative aspect-square overflow-hidden bg-[#F9F9F9] rounded-2xl">
                <img
                  src={item.img}
                  className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-700"
                  alt={item.name}
                />
                <button className="absolute top-4 right-4 p-2.5 bg-white rounded-full shadow-sm hover:text-red-400 transition-all opacity-0 group-hover:opacity-100">
                  <Heart size={16} />
                </button>
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-all duration-500 bg-white/60 backdrop-blur-sm">
                  <button className="w-full py-3 bg-[#2D2D2D] text-white text-[10px] uppercase tracking-[0.2em] font-bold rounded-lg flex items-center justify-center gap-2">
                    <ShoppingBag size={14} /> Add to Bag
                  </button>
                </div>
              </div>
              <div className="mt-6">
                <p className="text-[9px] uppercase tracking-[0.3em] text-[#b5838d] font-bold mb-2">
                  {item.category}
                </p>
                <h3 className="text-xl font-playfair text-[#2D2D2D] mb-2">
                  {item.name}
                </h3>
                <p className="text-gray-500 font-light tracking-widest">
                  Rs. {item.price} PKR
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
