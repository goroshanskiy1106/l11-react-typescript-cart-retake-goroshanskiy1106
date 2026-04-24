import type { CartModalProps } from '../types'
import CartItem from './CartItem'
import './CartModal.css'

export default function CartModal({ isOpen, items, onClose, onRemoveItem }: CartModalProps) {
  if (!isOpen) {
    return null
  }

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => {
    const priceWithDiscount = item.product.price * (1 - item.product.discount / 100)
    return sum + (priceWithDiscount * item.quantity)
  }, 0)

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Корзина</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          {items.length === 0
            ? (
                <div className="empty-cart">
                  <div className="empty-cart-icon">🛒</div>
                  <p>Корзина пуста</p>
                  <button className="continue-shopping-btn" onClick={onClose}>
                    Продолжить покупки
                  </button>
                </div>
              )
            : (
                <>
                  <div className="cart-table-container">
                    <table className="cart-table">
                      <thead>
                        <tr>
                          <th>Товар</th>
                          <th>Цена</th>
                          <th>Количество</th>
                          <th>Сумма</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {items.map(item => (
                          <CartItem key={item.product.id} item={item} onRemoveItem={onRemoveItem} />
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="cart-summary">
                    <div className="summary-row">
                      <span>Товаров в корзине:</span>
                      <span>
                        {totalQuantity}
                        {' '}
                        шт.
                      </span>
                    </div>
                    <div className="summary-row total">
                      <span>Общая сумма:</span>
                      <span className="total-price">
                        {totalPrice.toFixed(0)}
                        {' '}
                        ₽
                      </span>
                    </div>
                  </div>
                </>
              )}
        </div>
      </div>
    </div>
  )
}
