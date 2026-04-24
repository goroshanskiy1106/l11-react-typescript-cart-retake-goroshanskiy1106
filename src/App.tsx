import { useEffect, useMemo, useState } from 'react'
import './App.css'
import ProductCard from './components/ProductCard'
import CartModal from './components/CartModal'
import type { CartProduct, Product } from './types'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [cartItems, setCartItems] = useState<CartProduct[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true)
        const response = await fetch('/products')

        if (!response.ok) {
          throw new Error('Ошибка при загрузке товаров')
        }

        const data = await response.json() as Product[]
        setProducts(data)
      }
      catch {
        setErrorMessage('Не удалось загрузить товары. Попробуйте позже.')
      }
      finally {
        setIsLoading(false)
      }
    }

    void fetchProducts()
  }, [])

  const handleAddToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(item => item.product.id === product.id)

      if (existingItem) {
        return prevItems.map(item => (
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ))
      }

      return [...prevItems, { product, quantity: 1 }]
    })
  }

  const handleRemoveFromCart = (productId: number) => {
    setCartItems(prevItems => prevItems.filter(item => item.product.id !== productId))
  }

  const handleClearCart = () => {
    setCartItems([])
  }

  const toggleCartModal = (isOpen: boolean) => {
    setIsCartOpen(isOpen)
  }

  const totalItemsInCart = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  )

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <h1 className="logo">Магазин электроники</h1>
          <div className="cart-section">
            <button
              className="clear-cart-btn"
              onClick={handleClearCart}
              disabled={totalItemsInCart === 0}
            >
              Очистить корзину
            </button>
            <div className="cart-icon" onClick={() => toggleCartModal(true)}>
              <span className="cart-count">{totalItemsInCart}</span>
              🛒
            </div>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <h2 className="products-title">Наши товары</h2>

          {isLoading && <div className="loading">Загрузка товаров...</div>}
          {!isLoading && errorMessage && <div className="error">{errorMessage}</div>}

          {!isLoading && !errorMessage && (
            <div className="products-grid">
              {products.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
              ))}
            </div>
          )}
        </div>
      </main>

      <CartModal
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => toggleCartModal(false)}
        onRemoveItem={handleRemoveFromCart}
      />
    </div>
  )
}
