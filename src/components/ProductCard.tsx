import React from 'react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
  category: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, title, price, imageUrl, category }) => {
  return (
    <Link to={`/product/${id}`} className="group block">
      <div className="bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800 transition-all duration-300 hover:border-orange-500 hover:shadow-[0_0_15px_rgba(249,115,22,0.3)]">
        <div className="aspect-w-3 aspect-h-4 relative overflow-hidden bg-zinc-800">
          <img
            src={imageUrl || 'https://picsum.photos/seed/biker/400/500'}
            alt={title}
            className="object-cover w-full h-64 md:h-80 transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-2 left-2">
            <span className="bg-zinc-950 text-orange-500 text-xs font-bold uppercase tracking-wider px-2 py-1 rounded">
              {category}
            </span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-white font-bold text-lg truncate mb-1">{title}</h3>
          <p className="text-orange-500 font-black text-xl">${price.toFixed(2)}</p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
