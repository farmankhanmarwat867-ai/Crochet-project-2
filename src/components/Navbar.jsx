import { useState } from 'react';
import { ShoppingBag, Heart, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <h1 className="text-2xl md:text-3xl font-playfair font-bold text-[#b5838d]">Mahnoor Crochet</h1>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8 font-medium">
              <a href="#" className="hover:text-[#b5838d] transition-colors">Home</a>
              <a href="#shop" className="hover:text-[#b5838d] transition-colors">Shop</a>
              <a href="#about" className="hover:text-[#b5838d] transition-colors">Our Story</a>
              <a href="#contact" className="hover:text-[#b5838d] transition-colors">Contact</a>
            </div>
          </div>

          <div className="flex items-center space-x-5">
            <Heart className="w-6 h-6 cursor-pointer hover:text-red-400 transition-colors" />
            <div className="relative cursor-pointer">
              <ShoppingBag className="w-6 h-6 hover:text-[#b5838d]" />
              <span className="absolute -top-2 -right-2 bg-[#b5838d] text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">0</span>
            </div>
            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#FFF8F0] border-t border-[#F8E8EE] p-4 space-y-4">
          <a href="#" className="block hover:text-[#b5838d]">Home</a>
          <a href="#shop" className="block hover:text-[#b5838d]">Shop</a>
          <a href="#about" className="block hover:text-[#b5838d]">Our Story</a>
          <a href="#contact" className="block hover:text-[#b5838d]">Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;