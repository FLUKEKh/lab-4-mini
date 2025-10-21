import React, { memo } from 'react'; // ✅ TODO 6: import memo

// ✅ TODO 5: ใช้ React.memo เพื่อป้องกัน re-render ที่ไม่จำเป็น
const ProductCard = memo(function ProductCard({ product, onAddToCart }) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 mx-auto mb-4"
      />
      <h2 className="font-semibold text-lg line-clamp-2 mb-2">
        {product.title}
      </h2>
      <p className="text-gray-600 mb-4">${product.price}</p>
      <button
        onClick={() => onAddToCart(product)}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  );
});

export default ProductCard;
