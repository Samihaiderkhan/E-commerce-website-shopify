import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';

const ProductCard = ({ product, onAddToCart }) => {
  const ratingDisplay = product.rating.toFixed(1).split('.');

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden rounded-2xl rounded-b-none">
        <img
          src={product.image}
          alt={product.name}
          className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent px-4 py-3 text-white">
          <span className="text-sm font-semibold uppercase tracking-wide">{product.category}</span>
          <span className="flex items-center gap-1 text-sm font-medium">
            ★ {product.rating.toFixed(1)}
          </span>
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700 shadow">
          Popular
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <Link to={`/product/${product.id}`} className="transition-colors hover:text-blue-600">
          <h3 className="text-xl font-semibold text-slate-900">{product.name}</h3>
        </Link>

        <p className="text-sm text-slate-500 line-clamp-2">{product.description}</p>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-3xl font-bold text-slate-900">${product.price.toFixed(2)}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">incl. taxes</p>
          </div>

          <div className="rounded-full bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 shadow-sm">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
          <div>
            <p className="text-xs font-semibold uppercase text-slate-500">Customer score</p>
            <p className="text-lg font-semibold text-slate-900">
              {ratingDisplay[0]}
              <span className="text-sm text-slate-500">.{ratingDisplay[1]}/5</span>
            </p>
          </div>

          <Button
            onClick={() => onAddToCart(product)}
            className="bg-gradient-to-r from-blue-600 to-indigo-500 px-6 py-2 font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:from-blue-500 hover:to-indigo-400"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;