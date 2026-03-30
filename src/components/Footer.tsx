import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 pt-12 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <span className="text-orange-500 font-black text-2xl tracking-tighter uppercase font-sans block mb-4">
              Iron&Leather
            </span>
            <p className="text-zinc-400 text-sm">
              Premium biker gear for those who live to ride. Built tough, built to last.
            </p>
          </div>
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-4">Shop</h3>
            <ul className="space-y-2">
              <li><Link to="/catalog?category=jackets" className="text-zinc-400 hover:text-orange-500 text-sm">Leather Jackets</Link></li>
              <li><Link to="/catalog?category=t-shirts" className="text-zinc-400 hover:text-orange-500 text-sm">T-Shirts</Link></li>
              <li><Link to="/catalog?category=pants" className="text-zinc-400 hover:text-orange-500 text-sm">Riding Pants</Link></li>
              <li><Link to="/catalog?category=accessories" className="text-zinc-400 hover:text-orange-500 text-sm">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-zinc-400 hover:text-orange-500 text-sm">Contact Us</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-orange-500 text-sm">Shipping Info</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-orange-500 text-sm">Returns & Exchanges</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-orange-500 text-sm">Size Guide</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-zinc-400 hover:text-orange-500">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-zinc-400 hover:text-orange-500">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-zinc-400 hover:text-orange-500">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-zinc-800 text-center">
          <p className="text-zinc-500 text-sm">
            &copy; {new Date().getFullYear()} Iron&Leather. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
