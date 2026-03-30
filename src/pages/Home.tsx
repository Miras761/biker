import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useEffect, useState } from 'react';
import { collection, getDocs, limit, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'), limit(4));
        const querySnapshot = await getDocs(q);
        const products = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setFeaturedProducts(products);
      } catch (error) {
        console.error("Error fetching featured products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="bg-zinc-950 min-h-screen text-white">
      {/* Hero Section */}
      <div className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=2070&auto=format&fit=crop"
            alt="Biker on road"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/50"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 text-white drop-shadow-lg">
            Ride <span className="text-orange-500">Hard</span>.<br /> Look Good.
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 mb-10 font-medium max-w-2xl mx-auto">
            Premium leather jackets, durable denim, and authentic biker gear for the open road.
          </p>
          <Link
            to="/catalog"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white uppercase tracking-widest bg-orange-600 hover:bg-orange-500 transition-colors rounded-sm shadow-[0_0_20px_rgba(234,88,12,0.4)] hover:shadow-[0_0_30px_rgba(234,88,12,0.6)]"
          >
            Shop Now <ArrowRight className="ml-2" size={24} />
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="border-y border-zinc-800 bg-zinc-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <ShieldCheck size={48} className="text-orange-500 mb-4" />
              <h3 className="text-xl font-bold uppercase tracking-wider mb-2">Premium Quality</h3>
              <p className="text-zinc-400">Built to withstand the toughest rides and weather conditions.</p>
            </div>
            <div className="flex flex-col items-center">
              <Truck size={48} className="text-orange-500 mb-4" />
              <h3 className="text-xl font-bold uppercase tracking-wider mb-2">Fast Shipping</h3>
              <p className="text-zinc-400">Free worldwide shipping on all orders over $150.</p>
            </div>
            <div className="flex flex-col items-center">
              <RotateCcw size={48} className="text-orange-500 mb-4" />
              <h3 className="text-xl font-bold uppercase tracking-wider mb-2">Easy Returns</h3>
              <p className="text-zinc-400">30-day hassle-free return policy if it doesn't fit right.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-white">New Arrivals</h2>
            <div className="h-1 w-20 bg-orange-500 mt-2"></div>
          </div>
          <Link to="/catalog" className="text-orange-500 hover:text-orange-400 font-bold uppercase tracking-wider flex items-center text-sm">
            View All <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.title}
                price={product.price}
                imageUrl={product.imageUrl}
                category={product.category}
              />
            ))}
            {featuredProducts.length === 0 && (
              <div className="col-span-full text-center py-10 text-zinc-500">
                No products found. Add some in the admin panel.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Categories Banner */}
      <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link to="/catalog?category=jackets" className="group relative h-80 overflow-hidden rounded-lg">
            <img src="https://images.unsplash.com/photo-1520975954732-57dd22299614?q=80&w=1000&auto=format&fit=crop" alt="Jackets" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <h3 className="text-4xl font-black uppercase tracking-tighter text-white mb-2">Leather Jackets</h3>
              <span className="text-orange-500 font-bold uppercase tracking-widest border border-orange-500 px-4 py-2 hover:bg-orange-500 hover:text-white transition-colors">Shop Now</span>
            </div>
          </Link>
          <Link to="/catalog?category=accessories" className="group relative h-80 overflow-hidden rounded-lg">
            <img src="https://images.unsplash.com/photo-1614174124352-4b47395018bb?q=80&w=1000&auto=format&fit=crop" alt="Accessories" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <h3 className="text-4xl font-black uppercase tracking-tighter text-white mb-2">Accessories</h3>
              <span className="text-orange-500 font-bold uppercase tracking-widest border border-orange-500 px-4 py-2 hover:bg-orange-500 hover:text-white transition-colors">Shop Now</span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
