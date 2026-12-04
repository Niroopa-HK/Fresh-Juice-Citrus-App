import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('freshjuice_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [orderType, setOrderType] = useState('DELIVERY'); // 'DELIVERY' | 'STORE_PICKUP'

  useEffect(() => {
    try {
      localStorage.setItem('freshjuice_cart', JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [items]);

  // Add item with customization tags
  const addToCart = (product, customization = {}) => {
    const size = customization.size || 'Medium';
    const sugar = customization.sugar || 'Normal';
    const ice = customization.ice || 'Normal';
    const quantity = customization.quantity || 1;

    // Calculate effective unit price based on size
    let unitPrice = Number(product.price);
    if (size === 'Large') unitPrice += 20;
    else if (size === 'Small' && unitPrice > 30) unitPrice -= 10;

    const itemKey = `${product.id}-${size}-${sugar}-${ice}`;

    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex((it) => it.key === itemKey);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        updated[existingIndex].subtotal = updated[existingIndex].unitPrice * updated[existingIndex].quantity;
        return updated;
      } else {
        return [
          ...prevItems,
          {
            key: itemKey,
            productId: product.id,
            name: product.name,
            imageUrl: product.imageUrl,
            basePrice: Number(product.price),
            unitPrice,
            quantity,
            size,
            sugar,
            ice,
            isCustomizable: product.isCustomizable,
            subtotal: unitPrice * quantity,
          },
        ];
      }
    });

    setIsDrawerOpen(true);
  };

  const updateQuantity = (itemKey, delta) => {
    setItems((prevItems) => {
      return prevItems
        .map((it) => {
          if (it.key === itemKey) {
            const newQty = it.quantity + delta;
            if (newQty <= 0) return null;
            return {
              ...it,
              quantity: newQty,
              subtotal: it.unitPrice * newQty,
            };
          }
          return it;
        })
        .filter(Boolean);
    });
  };

  const removeFromCart = (itemKey) => {
    setItems((prevItems) => prevItems.filter((it) => it.key !== itemKey));
  };

  const clearCart = () => {
    setItems([]);
  };

  const cartSubtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
  const deliveryFee = orderType === 'DELIVERY' && items.length > 0 ? (cartSubtotal >= 250 ? 0 : 20) : 0;
  const cartTotal = cartSubtotal + deliveryFee;
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartSubtotal,
        deliveryFee,
        cartTotal,
        cartCount,
        isDrawerOpen,
        setIsDrawerOpen,
        orderType,
        setOrderType,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
