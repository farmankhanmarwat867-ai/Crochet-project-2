const items = [
  {
    id: 1,
    name: "Classic Crochet Gajra Set",
    price: "1,800",
    tag: "Traditional",
    img: "https://images.unsplash.com/photo-1615486511484-92e172cc4ee0?q=80&w=800", // Representative of white/jasmine crochet
  },
  {
    id: 2,
    name: "Pastel Rose Bouquet",
    price: "4,500",
    tag: "Bestseller",
    img: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=800",
  },
  {
    id: 3,
    name: "Lavender Dream Wrap",
    price: "2,200",
    tag: "New Arrival",
    img: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=800",
  },
  {
    id: 4,
    name: "Sun-Kissed Daisy Pin",
    price: "950",
    tag: "Accessory",
    img: "https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?q=80&w=800",
  },
];

const Products = () => {
  return (
    <section className="py-32 px-6 max-w-[1400px] mx-auto bg-[#FFF8F0]">
      <div className="flex flex-col md:flex-row justify-between items-end mb-24 space-y-8">
        <div className="max-w-xl">
          <h2 className="text-6xl font-playfair italic mb-8 leading-tight">
            The Crochet <br /> Gallery
          </h2>
          <p className="text-gray-500 font-light leading-loose text-sm tracking-widest uppercase">
            Artisan pieces handcrafted by Mahnoor using premium local threads.
          </p>
        </div>
        <div className="hidden lg:block w-32 h-[1px] bg-[#b5838d] mb-4"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-16 gap-y-24">
        {items.map((item, index) => (
          <div
            key={item.id}
            className={`group cursor-pointer ${index % 2 !== 0 ? "md:mt-24" : ""}`}
          >
            <div className="relative overflow-hidden rounded-[2.5rem] bg-[#EAE4F2]/10 aspect-[4/5]">
              <div className="absolute top-6 left-6 z-10">
                <span className="bg-white/80 backdrop-blur-md px-4 py-1 rounded-full text-[10px] tracking-widest uppercase font-bold text-[#b5838d]">
                  {item.tag}
                </span>
              </div>
              <img
                src={item.img}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                alt={item.name}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500"></div>
            </div>
            <div className="mt-8 flex justify-between items-center border-b border-[#F8E8EE] pb-6">
              <div>
                <h3 className="font-playfair text-3xl text-[#2D2D2D] group-hover:translate-x-2 transition-transform duration-500 italic">
                  {item.name}
                </h3>
                <p className="text-gray-400 text-[10px] mt-2 uppercase tracking-[0.3em]">
                  Bespoke Order • D.I. Khan
                </p>
              </div>
              <div className="text-right">
                <p className="text-[#b5838d] font-bold text-xl">
                  Rs. {item.price}
                </p>
                <button className="text-[10px] uppercase font-bold tracking-tighter mt-2 text-gray-400 hover:text-[#b5838d] transition-colors">
                  + Add to bag
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Products;
