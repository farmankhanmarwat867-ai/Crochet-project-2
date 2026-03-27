import { Mail, MessageCircle, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-[#F8E8EE] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-playfair font-bold text-[#b5838d] mb-6">
              Mahnoor Crochet
            </h3>
            <p className="text-gray-500 leading-relaxed text-sm">
              Bringing art to life, one stitch at a time. Luxury handmade
              flowers from the heart of Dera Ismail Khan.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-[#4A4A4A]">Quick Links</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li>
                <a href="#" className="hover:text-[#b5838d] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#shop"
                  className="hover:text-[#b5838d] transition-colors"
                >
                  Shop
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-[#b5838d] transition-colors"
                >
                  Our Story
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-[#4A4A4A]">Customer Care</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li>
                <a href="#" className="hover:text-[#b5838d] transition-colors">
                  Shipping
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#b5838d] transition-colors">
                  Custom Orders
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} /> 03359095862
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-6 text-[#4A4A4A]">
              Follow Our Journey
            </h4>
            <div className="flex space-x-4">
              {/* Instagram SVG - Error Proof */}
              <a
                href="#"
                className="w-10 h-10 bg-[#F8E8EE] rounded-full flex items-center justify-center text-[#b5838d] hover:bg-[#b5838d] hover:text-white transition-all"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                </svg>
              </a>
              {/* Facebook SVG - Error Proof */}
              <a
                href="#"
                className="w-10 h-10 bg-[#F8E8EE] rounded-full flex items-center justify-center text-[#b5838d] hover:bg-[#b5838d] hover:text-white transition-all"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              {/* Mail Icon - Standard (Safe) */}
              <a
                href="mailto:mahnoorburki5@gmail.com"
                className="w-10 h-10 bg-[#F8E8EE] rounded-full flex items-center justify-center text-[#b5838d] hover:bg-[#b5838d] hover:text-white transition-all"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#F8E8EE] pt-10 text-center">
          <p className="text-gray-400 text-xs tracking-widest italic">
            &copy; 2026 MAHNOOR CROCHET. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
