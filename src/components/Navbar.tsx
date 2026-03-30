import { Link } from 'react-router-dom';
import { ShoppingCart, LogIn, LogOut, Menu, X, ShieldAlert } from 'lucide-react';
import { useStore } from '../store/useStore';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, signOut } from 'firebase/auth';
import { useState } from 'react';

export default function Navbar() {
  const { cart, user, isAdmin } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="bg-zinc-950 border-b border-zinc-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0">
              <span className="text-orange-500 font-black text-2xl tracking-tighter uppercase font-sans">
                Iron&Leather
              </span>
            </Link>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link to="/catalog" className="text-zinc-300 hover:text-white px-3 py-2 rounded-md text-sm font-bold uppercase tracking-wider">
                  Catalog
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="text-red-500 hover:text-red-400 px-3 py-2 rounded-md text-sm font-bold uppercase tracking-wider flex items-center gap-1">
                    <ShieldAlert size={16} /> Admin
                  </Link>
                )}
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6 gap-4">
              <Link to="/cart" className="text-zinc-300 hover:text-white relative p-2">
                <ShoppingCart size={24} />
                {cartItemsCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-orange-600 rounded-full">
                    {cartItemsCount}
                  </span>
                )}
              </Link>
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="text-zinc-400 text-sm">{user.displayName}</span>
                  <button onClick={handleLogout} className="text-zinc-300 hover:text-white p-2">
                    <LogOut size={24} />
                  </button>
                </div>
              ) : (
                <button onClick={handleLogin} className="text-zinc-300 hover:text-white p-2">
                  <LogIn size={24} />
                </button>
              )}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-zinc-900">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/catalog" className="text-zinc-300 hover:text-white block px-3 py-2 rounded-md text-base font-bold uppercase tracking-wider">
              Catalog
            </Link>
            {isAdmin && (
              <Link to="/admin" className="text-red-500 hover:text-red-400 block px-3 py-2 rounded-md text-base font-bold uppercase tracking-wider">
                Admin
              </Link>
            )}
            <Link to="/cart" className="text-zinc-300 hover:text-white flex items-center gap-2 px-3 py-2 rounded-md text-base font-bold uppercase tracking-wider">
              <ShoppingCart size={20} /> Cart ({cartItemsCount})
            </Link>
            {user ? (
              <button onClick={handleLogout} className="text-zinc-300 hover:text-white flex items-center gap-2 px-3 py-2 rounded-md text-base font-bold uppercase tracking-wider w-full text-left">
                <LogOut size={20} /> Logout
              </button>
            ) : (
              <button onClick={handleLogin} className="text-zinc-300 hover:text-white flex items-center gap-2 px-3 py-2 rounded-md text-base font-bold uppercase tracking-wider w-full text-left">
                <LogIn size={20} /> Login
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
