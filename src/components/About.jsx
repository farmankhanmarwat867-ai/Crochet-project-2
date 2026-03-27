const About = () => {
  return (
    <section id="about" className="py-24 bg-[#EAE4F2]/30">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2 relative">
          <div className="absolute -top-4 -left-4 w-full h-full border-2 border-[#F8E8EE] rounded-2xl"></div>
          <img
            src="https://nigaarish.com/cdn/shop/files/IMG_3473_1.jpg?v=1757198925"
            alt="Mahnoor Working"
            className="relative z-10 rounded-2xl shadow-2xl"
          />
        </div>
        <div className="md:w-1/2">
          <span className="text-[#b5838d] font-semibold tracking-widest uppercase text-sm">
            Behind the Hook
          </span>
          <h2 className="text-4xl md:text-5xl font-playfair mt-4 mb-6 leading-tight">
            Crafting Memories in Dera Ismail Khan
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Hi, I'm <strong>Mahnoor</strong>. Every stitch at Mahnoor Crochet
            tells a story of patience, love, and creativity. What started as a
            hobby in the beautiful city of Dera Ismail Khan has blossomed into a
            boutique experience for those who appreciate the slow, intentional
            art of handmade gifts.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8 italic">
            "We don't just sell crochet; we deliver everlasting blooms that
            never fade."
          </p>
          <button className="bg-[#b5838d] text-white px-8 py-3 rounded-full hover:bg-[#9d6b75] transition-all">
            Read My Story
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
