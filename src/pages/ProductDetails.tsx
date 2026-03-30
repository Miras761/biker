import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useStore } from '../store/useStore';
import { ShoppingCart, ArrowLeft, ShieldCheck, Truck } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const addToCart = useStore((state) => state.addToCart);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setProduct({ id: docSnap.id, ...data });
          if (data.sizes && data.sizes.length > 0) {
            setSelectedSize(data.sizes[0]);
          }
        } else {
          navigate('/catalog');
        }
      } catch (error) {
        console.error("Error fetching product", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (!product || !selectedSize) return;
    addToCart({
      productId: product.id,
      title: product.title,
      price: product.price,
      quantity,
      size: selectedSize,
      imageUrl: product.imageUrl,
    });
    // Optional: show a toast or feedback
  };

  if (loading) {
    return (
      <div className="bg-zinc-950 min-h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="bg-zinc-950 min-h-screen text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-zinc-400 hover:text-orange-500 mb-8 font-bold uppercase tracking-wider text-sm transition-colors"
        >
          <ArrowLeft size={16} className="mr-2" /> Back to Catalog
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800 p-4">
            <img
              src={product.imageUrl || 'https://picsum.photos/seed/biker/800/1000'}
              alt={product.title}
              className="w-full h-auto object-cover rounded"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-2">
              <span className="bg-zinc-800 text-orange-500 text-xs font-bold uppercase tracking-wider px-2 py-1 rounded">
                {product.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-white">
              {product.title}
            </h1>
            <p className="text-3xl font-black text-orange-500 mb-6">
              ${product.price.toFixed(2)}
            </p>
            
            <div className="prose prose-invert prose-zinc max-w-none mb-8">
              <p className="text-zinc-300 leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>

            <div className="mb-8 border-t border-zinc-800 pt-8">
              <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-zinc-400">Select Size</h3>
              <div className="flex flex-wrap gap-3">
                {product.sizes?.map((size: string) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded flex items-center justify-center font-bold uppercase transition-all ${
                      selectedSize === size
                        ? 'bg-orange-600 text-white border-2 border-orange-500 shadow-[0_0_10px_rgba(234,88,12,0.5)]'
                        : 'bg-zinc-900 text-zinc-400 border border-zinc-700 hover:border-orange-500 hover:text-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8 flex items-center gap-4">
              <div className="flex items-center border border-zinc-700 rounded bg-zinc-900">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors font-bold"
                >
                  -
                </button>
                <span className="px-4 py-3 font-bold text-lg min-w-[3rem] text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors font-bold"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0 || !selectedSize}
                className="flex-1 flex items-center justify-center px-8 py-4 text-lg font-bold text-white uppercase tracking-widest bg-orange-600 hover:bg-orange-500 transition-colors rounded shadow-[0_0_15px_rgba(234,88,12,0.3)] hover:shadow-[0_0_25px_rgba(234,88,12,0.5)] disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
              >
                <ShoppingCart className="mr-2" size={20} />
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-zinc-800 pt-8">
              <div className="flex items-center text-zinc-400">
                <ShieldCheck className="text-orange-500 mr-3" size={24} />
                <span className="text-sm font-bold uppercase tracking-wider">Lifetime Warranty</span>
              </div>
              <div className="flex items-center text-zinc-400">
                <Truck className="text-orange-500 mr-3" size={24} />
                <span className="text-sm font-bold uppercase tracking-wider">Free Shipping</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
