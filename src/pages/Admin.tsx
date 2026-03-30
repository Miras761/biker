import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import { collection, getDocs, setDoc, deleteDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { Plus, Trash2, Edit, Save, X } from 'lucide-react';

export default function Admin() {
  const { isAdmin } = useStore();
  const navigate = useNavigate();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: 0,
    imageUrl: '',
    category: 'jackets',
    sizes: 'S,M,L,XL',
    stock: 10
  });

  useEffect(() => {
    if (!isAdmin) {
      navigate('/');
      return;
    }
    fetchProducts();
  }, [isAdmin, navigate]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'products'));
      const productsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProducts(productsData);
    } catch (error) {
      console.error("Error fetching products", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'stock' ? Number(value) : value
    }));
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const id = crypto.randomUUID();
      const newProduct = {
        ...formData,
        sizes: formData.sizes.split(',').map(s => s.trim()),
        createdAt: new Date().toISOString(),
        id
      };
      await setDoc(doc(db, 'products', id), newProduct);
      setIsAdding(false);
      fetchProducts();
      setFormData({
        title: '',
        description: '',
        price: 0,
        imageUrl: '',
        category: 'jackets',
        sizes: 'S,M,L,XL',
        stock: 10
      });
    } catch (error) {
      console.error("Error adding product", error);
      alert("Failed to add product");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteDoc(doc(db, 'products', id));
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product", error);
      alert("Failed to delete product");
    }
  };

  if (!isAdmin) return null;

  return (
    <div className="bg-zinc-950 min-h-screen text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12 border-b border-zinc-800 pb-6">
          <h1 className="text-4xl font-black uppercase tracking-tighter text-white">
            Admin <span className="text-red-500">Dashboard</span>
          </h1>
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-wider rounded transition-colors"
          >
            {isAdding ? <X size={20} className="mr-2" /> : <Plus size={20} className="mr-2" />}
            {isAdding ? 'Cancel' : 'Add Product'}
          </button>
        </div>

        {isAdding && (
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-lg mb-12">
            <h2 className="text-2xl font-black uppercase tracking-tighter mb-6 text-white">Add New Product</h2>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-zinc-400 text-sm font-bold uppercase tracking-wider mb-2">Title</label>
                <input required type="text" name="title" value={formData.title} onChange={handleInputChange} className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white focus:border-red-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-zinc-400 text-sm font-bold uppercase tracking-wider mb-2">Price ($)</label>
                <input required type="number" step="0.01" name="price" value={formData.price} onChange={handleInputChange} className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white focus:border-red-500 focus:outline-none" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-zinc-400 text-sm font-bold uppercase tracking-wider mb-2">Description</label>
                <textarea required name="description" value={formData.description} onChange={handleInputChange} rows={4} className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white focus:border-red-500 focus:outline-none"></textarea>
              </div>
              <div>
                <label className="block text-zinc-400 text-sm font-bold uppercase tracking-wider mb-2">Image URL</label>
                <input required type="url" name="imageUrl" value={formData.imageUrl} onChange={handleInputChange} className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white focus:border-red-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-zinc-400 text-sm font-bold uppercase tracking-wider mb-2">Category</label>
                <select name="category" value={formData.category} onChange={handleInputChange} className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white focus:border-red-500 focus:outline-none">
                  <option value="jackets">Jackets</option>
                  <option value="t-shirts">T-Shirts</option>
                  <option value="pants">Pants</option>
                  <option value="accessories">Accessories</option>
                </select>
              </div>
              <div>
                <label className="block text-zinc-400 text-sm font-bold uppercase tracking-wider mb-2">Sizes (comma separated)</label>
                <input required type="text" name="sizes" value={formData.sizes} onChange={handleInputChange} className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white focus:border-red-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-zinc-400 text-sm font-bold uppercase tracking-wider mb-2">Stock</label>
                <input required type="number" name="stock" value={formData.stock} onChange={handleInputChange} className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-white focus:border-red-500 focus:outline-none" />
              </div>
              <div className="md:col-span-2 flex justify-end">
                <button type="submit" className="flex items-center px-8 py-3 bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-wider rounded transition-colors">
                  <Save size={20} className="mr-2" /> Save Product
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
          </div>
        ) : (
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-950 border-b border-zinc-800">
                    <th className="p-4 text-zinc-400 font-bold uppercase tracking-wider text-sm">Product</th>
                    <th className="p-4 text-zinc-400 font-bold uppercase tracking-wider text-sm">Category</th>
                    <th className="p-4 text-zinc-400 font-bold uppercase tracking-wider text-sm">Price</th>
                    <th className="p-4 text-zinc-400 font-bold uppercase tracking-wider text-sm">Stock</th>
                    <th className="p-4 text-zinc-400 font-bold uppercase tracking-wider text-sm text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-zinc-800 hover:bg-zinc-800/50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-4">
                          <img src={product.imageUrl || 'https://picsum.photos/seed/biker/50/50'} alt={product.title} className="w-12 h-12 rounded object-cover" referrerPolicy="no-referrer" />
                          <span className="font-bold text-white">{product.title}</span>
                        </div>
                      </td>
                      <td className="p-4 text-zinc-300 uppercase text-sm tracking-wider">{product.category}</td>
                      <td className="p-4 text-orange-500 font-bold">${product.price.toFixed(2)}</td>
                      <td className="p-4 text-zinc-300">{product.stock}</td>
                      <td className="p-4 text-right">
                        <button onClick={() => handleDelete(product.id)} className="text-zinc-500 hover:text-red-500 transition-colors p-2">
                          <Trash2 size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-zinc-500">No products found. Add some above.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
