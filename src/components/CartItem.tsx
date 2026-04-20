import type { CartItemProps } from '../types'

export default function CartItem({ item, onRemoveItem }: CartItemProps) {
  const product = item.product
  const actualPrice = product.discount > 0
    ? product.price * (1 - product.discount / 100)
    : product.price
  const total = actualPrice * item.quantity

  return (
    <tr key={product.id} className="cart-item">
      <td className="product-info">
        <div className="product-name">{product.name}</div>
        {product.discount > 0 && (
          <div className="discount-tag">
            -
            {product.discount}
            %
          </div>
        )}
      </td>
      <td className="price-cell">
        {product.discount > 0
          ? (
              <div className="discounted-price">
                <span className="current-price">{`${actualPrice.toFixed(0)} ₽`}</span>
                <span className="original-price">{`${product.price.toFixed(0)} ₽`}</span>
              </div>
            )
          : (
              <span className="current-price">{`${actualPrice.toFixed(0)} ₽`}</span>
            )}
      </td>
      <td className="quantity-cell">
        <span className="quantity">{item.quantity}</span>
      </td>
      <td className="total-cell">
        <span className="item-total">{`${total.toFixed(0)} ₽`}</span>
      </td>
      <td className="actions-cell">
        <button
          className="remove-btn"
          onClick={() => onRemoveItem(product.id)}
          title="Удалить из корзины"
        >
          🗑️
        </button>
      </td>
    </tr>
  )
}
