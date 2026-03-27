const cats = [
  {
    name: "Single Stems",
    count: "12 Products",
    img: "https://nigaarish.com/cdn/shop/files/IMG_6257_1.jpg?v=1770377404",
  },
  {
    name: "Everlasting Bouquets",
    count: "08 Products",
    img: "https://nigaarish.com/cdn/shop/files/15_1.jpg?v=1767897127",
  },
  {
    name: "Potted Decor",
    count: "15 Products",
    img: "https://nigaarish.com/cdn/shop/files/18_c1fac4cc-fa43-4adf-9ccd-5a5e586286bb.jpg?v=1767896482",
  },
];

const Categories = () => {
  return (
    <section className="py-24 bg-[#FFF8F0] px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        {cats.map((cat, i) => (
          <div
            key={i}
            className="group relative h-[500px] overflow-hidden rounded-[2rem] cursor-pointer"
          >
            <img
              src={cat.img}
              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
              alt={cat.name}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
            <div className="absolute bottom-10 left-10 text-white">
              <p className="text-[10px] uppercase tracking-widest mb-2 opacity-80">
                {cat.count}
              </p>
              <h3 className="text-3xl font-playfair italic mb-4">{cat.name}</h3>
              <span className="inline-block border-b border-white text-[10px] uppercase tracking-widest pb-1 group-hover:pr-4 transition-all">
                Shop Now
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
