import React from 'react';
import { ShoppingCart } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
}

interface ProductCardProps {
  product: Product;
  onPurchase: (productId: string) => void;
  loading?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPurchase, loading }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-gray-600 mb-4">{product.description}</p>
        
        <div className="mb-4">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            £{(product.price / 100).toFixed(0)}
          </div>
        </div>

        <ul className="space-y-2 mb-6">
          {product.features.map((feature, index) => (
            <li key={index} className="flex items-center text-sm text-gray-600">
              <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={() => onPurchase(product.id)}
        disabled={loading}
        className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {loading ? (
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
        ) : (
          <>
            <ShoppingCart className="w-5 h-5 mr-2" />
            Purchase Now
          </>
        )}
      </button>
    </div>
  );
};