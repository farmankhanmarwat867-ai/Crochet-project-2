const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-[#F5F5DC]/30">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-playfair mb-6">Let's Connect</h2>
          <p className="text-gray-600 mb-8">
            Have a custom request or just want to say hello? Drop a message
            below!
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                📧
              </div>
              <p className="text-gray-700">mahnoorburki5@gmail.com</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                📞
              </div>
              <p className="text-gray-700">03359095862</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                📍
              </div>
              <p className="text-gray-700">Dera Ismail Khan, Pakistan</p>
            </div>
          </div>
        </div>

        <form className="bg-white p-8 rounded-3xl shadow-xl space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full px-4 py-3 rounded-xl border border-[#F8E8EE] outline-none focus:border-[#b5838d]"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 rounded-xl border border-[#F8E8EE] outline-none focus:border-[#b5838d]"
            />
          </div>
          <input
            type="text"
            placeholder="Subject"
            className="w-full px-4 py-3 rounded-xl border border-[#F8E8EE] outline-none focus:border-[#b5838d]"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="w-full px-4 py-3 rounded-xl border border-[#F8E8EE] outline-none focus:border-[#b5838d]"
          ></textarea>
          <button className="w-full bg-[#b5838d] text-white py-4 rounded-xl font-semibold hover:bg-[#9d6b75] transition-colors shadow-lg shadow-[#b5838d]/20">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
