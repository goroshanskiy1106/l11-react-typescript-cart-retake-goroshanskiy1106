import React from 'react'
import type { Product } from '../types'
import './ProductCard.css'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className={`product-card ${product.stock === 0 ? 'out-of-stock' : ''}`}>
      <div className="product-image">
        <div className="image-placeholder">📱</div>
        {product.discount > 0 && (<div className="discount-badge">{`-${product.discount}%`}</div>)}
        {product.stock === 0 && (<div className="out-of-stock-badge">Нет в наличии</div>)}
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>

        <div className="product-meta">
          <div className="stock-info">{`В наличии: ${product.stock} шт.`}</div>
        </div>

        <div className="product-pricing">
          {product.discount > 0
            ? (
                <div className="price-with-discount">
                  <span className="discount">{`Скидка ${product.discount} %`}</span>
                  <span className="current-price">{`${product.price.toFixed(0)} ₽`}</span>
                </div>
              )
            : <div className="current-price">{`${product.price.toFixed(0)} ₽`}</div>}
        </div>

        <button
          className={`add-to-cart-btn ${product.stock === 0 ? 'disabled' : ''}`}
          onClick={() => onAddToCart(product)}
          disabled={product.stock === 0}
        >
          {product.stock === 0 ? 'Нет в наличии' : 'Добавить в корзину'}
        </button>
      </div>
    </div>
  )
}

export default ProductCard
