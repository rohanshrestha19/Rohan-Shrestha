
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="group relative block">
      <div className="aspect-[4/5] w-full overflow-hidden rounded-[2.5rem] bg-zinc-50 relative border border-transparent group-hover:border-zinc-100 transition-all duration-500 shadow-sm group-hover:shadow-2xl">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />
        {product.isNew && (
          <span className="absolute top-6 left-6 bg-blue-600 text-white text-[10px] uppercase font-black px-3 py-1.5 rounded-full shadow-lg shadow-blue-200">
            New Arrival
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
            <button className="w-full bg-white text-zinc-900 text-xs font-black py-4 rounded-2xl hover:bg-blue-600 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-500 uppercase tracking-widest">
                Quick View
            </button>
        </div>
      </div>
      <div className="mt-6 px-2 flex justify-between items-start">
        <div>
          <h3 className="text-sm font-black text-zinc-900 uppercase tracking-tighter line-clamp-1">{product.name}</h3>
          <p className="mt-1 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{product.category}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-black text-zinc-900">${product.price}</p>
          <div className="flex items-center gap-0.5 mt-1">
             <span className="text-[10px] font-black text-yellow-400">★</span>
             <span className="text-[10px] font-black text-zinc-400">{product.rating}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
