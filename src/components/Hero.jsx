const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center bg-[#FFF8F0] overflow-hidden">
      {/* Background with real crochet texture */}
      <div className="absolute inset-0 z-0 flex">
        <div className="w-1/2 h-full hidden md:block border-r border-[#F8E8EE]">
          <img
            src="https://nigaarish.com/cdn/shop/files/IMG_6254_1.jpg?v=1770377404"
            className="w-full h-full object-cover opacity-80 mix-blend-multiply"
            alt="Close up crochet texture"
          />
        </div>
        <div className="w-full md:w-1/2 h-full">
          <img
            src="https://nigaarish.com/cdn/shop/files/IMG_6264_1.jpg?v=1770377397"
            className="w-full h-full object-cover opacity-90"
            alt="Handmade Crochet Flowers"
          />
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-[#FFF8F0]/30 via-transparent to-[#FFF8F0]/90"></div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <span className="text-[#b5838d] tracking-[0.5em] uppercase text-[10px] mb-8 block font-bold reveal-text">
          Dera Ismail Khan Boutique
        </span>
        <h1 className="text-6xl md:text-9xl font-playfair italic text-[#2D2D2D] leading-[0.9] mb-10">
          Stitched <br />{" "}
          <span className="text-[#b5838d] transition-all hover:tracking-widest duration-700 cursor-default">
            Eternity
          </span>
        </h1>
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          <button className="group relative px-14 py-5 overflow-hidden rounded-full border border-[#b5838d] bg-white/20 backdrop-blur-sm shadow-xl">
            <span className="relative z-10 text-[#b5838d] group-hover:text-white transition-colors duration-500 uppercase tracking-[0.2em] text-xs font-bold">
              Explore Blooms
            </span>
            <div className="absolute inset-0 bg-[#b5838d] translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
          </button>
        </div>
      </div>
    </section>
  );
};
export default Hero;
