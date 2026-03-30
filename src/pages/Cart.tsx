import { useStore } from '../store/useStore';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { collection, setDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useState } from 'react';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, user } = useStore();
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  const handleCheckout = async () => {
    if (!user) {
      alert("Please login to checkout");
      return;
    }
    
    setIsCheckingOut(true);
    try {
      const id = crypto.randomUUID();
      const orderData = {
        id,
        userId: user.uid,
        items: cart.map(item => ({
          productId: item.productId,
          title: item.title,
          price: item.price,
          quantity: item.quantity,
          size: item.size
        })),
        total,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      await setDoc(doc(db, 'orders', id), orderData);
      clearCart();
      alert("Order placed successfully! Ride safe.");
      navigate('/');
    } catch (error) {
      console.error("Checkout failed", error);
      alert("Checkout failed. Please try again.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="bg-zinc-950 min-h-screen text-white py-20 flex flex-col items-center justify-center">
        <ShoppingBag size={64} className="text-zinc-800 mb-6" />
        <h2 className="text-3xl font-black uppercase tracking-tighter mb-4 text-zinc-400">Your Cart is Empty</h2>
        <p className="text-zinc-500 mb-8 max-w-md text-center">Looks like you haven't added any gear to your cart yet.</p>
        <Link 
          to="/catalog" 
          className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white uppercase tracking-widest bg-orange-600 hover:bg-orange-500 transition-colors rounded shadow-[0_0_15px_rgba(234,88,12,0.3)] hover:shadow-[0_0_25px_rgba(234,88,12,0.5)]"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-zinc-950 min-h-screen text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-12 text-white border-b border-zinc-800 pb-6">
          Your <span className="text-orange-500">Cart</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div key={`${item.productId}-${item.size}`} className="flex flex-col sm:flex-row items-center gap-6 bg-zinc-900 border border-zinc-800 p-4 rounded-lg">
                <img 
                  src={item.imageUrl || 'https://picsum.photos/seed/biker/200/200'} 
                  alt={item.title} 
                  className="w-24 h-24 object-cover rounded bg-zinc-800"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 flex flex-col w-full">
                  <div className="flex justify-between items-start mb-2">
                    <Link to={`/product/${item.productId}`} className="text-lg font-bold uppercase tracking-wider hover:text-orange-500 transition-colors">
                      {item.title}
                    </Link>
                    <p className="text-orange-500 font-black text-xl">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <p className="text-zinc-400 text-sm font-bold uppercase tracking-wider mb-4">Size: {item.size}</p>
                  
                  <div className="flex justify-between items-center mt-auto">
                    <div className="flex items-center border border-zinc-700 rounded bg-zinc-950">
                      <button 
                        onClick={() => updateQuantity(item.productId, item.size, Math.max(1, item.quantity - 1))}
                        className="px-3 py-1 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors font-bold"
                      >
                        -
                      </button>
                      <span className="px-3 py-1 font-bold text-sm min-w-[2rem] text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                        className="px-3 py-1 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors font-bold"
                      >
                        +
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.productId, item.size)}
                      className="text-zinc-500 hover:text-red-500 transition-colors p-2"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-lg sticky top-24">
              <h3 className="text-2xl font-black uppercase tracking-tighter mb-6 border-b border-zinc-800 pb-4">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-zinc-400 font-bold uppercase tracking-wider text-sm">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-zinc-400 font-bold uppercase tracking-wider text-sm">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="border-t border-zinc-800 pt-4 flex justify-between text-white font-black uppercase tracking-tighter text-2xl">
                  <span>Total</span>
                  <span className="text-orange-500">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full flex items-center justify-center px-8 py-4 text-lg font-bold text-white uppercase tracking-widest bg-orange-600 hover:bg-orange-500 transition-colors rounded shadow-[0_0_15px_rgba(234,88,12,0.3)] hover:shadow-[0_0_25px_rgba(234,88,12,0.5)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isCheckingOut ? 'Processing...' : 'Checkout'} <ArrowRight className="ml-2" size={20} />
              </button>
              
              {!user && (
                <p className="text-red-400 text-xs font-bold uppercase tracking-wider mt-4 text-center">
                  * You must be logged in to checkout
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
