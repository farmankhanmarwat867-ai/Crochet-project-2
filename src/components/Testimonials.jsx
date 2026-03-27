const Testimonials = () => {
  const reviews = [
    { name: "Ayesha Khan", text: "The quality is unmatched! The lavender bouquet smells as good as it looks.", city: "Lahore" },
    { name: "Sara Ahmed", text: "Perfect gift for my anniversary. The packaging was so aesthetic!", city: "Islamabad" },
    { name: "Zainab Malik", text: "Truly a premium feel. Mahnoor is an artist with the hook.", city: "Karachi" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-playfair mb-12 italic">Happy Customers</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <div key={i} className="bg-[#FFF8F0] p-8 rounded-3xl border border-[#F8E8EE] hover:scale-105 transition-transform">
              <div className="flex justify-center mb-4 text-yellow-400">★★★★★</div>
              <p className="text-gray-600 mb-6 italic">"{rev.text}"</p>
              <h4 className="font-semibold text-gray-800">{rev.name}</h4>
              <span className="text-xs text-[#b5838d]">{rev.city}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;