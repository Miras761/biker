import { useEffect, useState } from 'react';
import { collection, getDocs, query, orderBy, where } from 'firebase/firestore';
import { db } from '../firebase';
import ProductCard from '../components/ProductCard';
import { useLocation } from 'react-router-dom';

export default function Catalog() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const categoryFilter = searchParams.get('category');

  const [activeCategory, setActiveCategory] = useState<string | null>(categoryFilter);

  useEffect(() => {
    setActiveCategory(categoryFilter);
  }, [categoryFilter]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
        if (activeCategory) {
          q = query(collection(db, 'products'), where('category', '==', activeCategory), orderBy('createdAt', 'desc'));
        }
        const querySnapshot = await getDocs(q);
        const productsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProducts(productsData);
      } catch (error) {
        console.error("Error fetching products", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [activeCategory]);

  const categories = [
    { id: null, name: 'All Gear' },
    { id: 'jackets', name: 'Jackets' },
    { id: 't-shirts', name: 'T-Shirts' },
    { id: 'pants', name: 'Pants' },
    { id: 'accessories', name: 'Accessories' }
  ];

  return (
    <div className="bg-zinc-950 min-h-screen text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-white">
            The <span className="text-orange-500">Armory</span>
          </h1>
          <p className="text-zinc-400 max-w-2xl">
            Browse our complete collection of premium biker apparel and accessories.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-lg sticky top-24">
              <h3 className="text-xl font-bold uppercase tracking-wider mb-6 border-b border-zinc-800 pb-4">Categories</h3>
              <ul className="space-y-3">
                {categories.map((cat) => (
                  <li key={cat.id || 'all'}>
                    <button
                      onClick={() => setActiveCategory(cat.id)}
                      className={`text-left w-full uppercase tracking-wider font-bold text-sm transition-colors ${
                        activeCategory === cat.id ? 'text-orange-500' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
              </div>
            ) : (
              <>
                <div className="mb-6 text-zinc-400 text-sm font-bold uppercase tracking-wider">
                  Showing {products.length} {products.length === 1 ? 'item' : 'items'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      id={product.id}
                      title={product.title}
                      price={product.price}
                      imageUrl={product.imageUrl}
                      category={product.category}
                    />
                  ))}
                </div>
                {products.length === 0 && (
                  <div className="text-center py-20 bg-zinc-900 border border-zinc-800 rounded-lg">
                    <p className="text-zinc-500 text-lg">No products found in this category.</p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
