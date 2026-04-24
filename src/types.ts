export interface Product {
  id: number
  name: string
  description: string
  stock: number
  price: number
  discount: number
}

export interface CartProduct {
  product: Product
  quantity: number
}

export interface CartItemProps {
  item: CartProduct
  onRemoveItem: (productId: number) => void
}

export interface CartModalProps {
  isOpen: boolean
  items: CartProduct[]
  onClose: () => void
  onRemoveItem: (productId: number) => void
}
