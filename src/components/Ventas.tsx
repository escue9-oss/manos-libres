import React from 'react';
import { useSalesStore } from '../stores/salesStore';
import { useToastStore } from '../stores/toastStore';
import type { ProductKey } from '../types';

const products: { key: ProductKey; emoji: string; name: string; color: string }[] = [
  { key: 'empanada', emoji: '🥟', name: 'Empanada', color: 'var(--orange)' },
  { key: 'pizza', emoji: '🍕', name: 'Pizza', color: 'var(--red)' },
  { key: 'bondiola', emoji: '🥩', name: 'Bondiola', color: 'var(--yellow)' },
];

const Ventas: React.FC = () => {
  const { cart, prices, history, addToCart, clearCart, confirmSale, updatePrice } = useSalesStore();
  const showToast = useToastStore((state) => state.showToast);

  const handleConfirmSale = async () => {
    await confirmSale();
    showToast('Venta registrada', 'success');
  };

  const total = Object.entries(cart).reduce(
    (sum, [prod, qty]) => sum + qty * prices[prod as ProductKey],
    0
  );

  return (
    <div className="tab-content">
      {/* Cart Bar */}
      <div className="cart-bar">
        <div className="cart-total">
          <span className="cart-label">Total pedido</span>
          <span className="cart-amount">${total.toLocaleString()}</span>
        </div>
        <button className="btn-secondary" onClick={clearCart}>Vaciar</button>
        <button className="btn-primary" onClick={handleConfirmSale}>Cobrar ✓</button>
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {products.slice(0, 2).map((prod) => (
          <ProductCard key={prod.key} product={prod} qty={cart[prod.key]} onAdd={() => addToCart(prod.key)} prices={prices} />
        ))}
        <ProductCard
          product={products[2]}
          qty={cart.bondiola}
          onAdd={() => addToCart('bondiola')}
          fullWidth
          prices={prices}
        />
      </div>

      {/* Price Editor */}
      <div className="price-editor">
        <h3>Precios</h3>
        {products.map((prod) => (
          <div key={prod.key} className="price-row">
            <span>{prod.name}</span>
            <input
              type="number"
              value={prices[prod.key]}
              onChange={(e) => updatePrice(prod.key, Number(e.target.value))}
            />
          </div>
        ))}
      </div>

      {/* Sales History */}
      <div className="sales-history">
        <h3>Últimas ventas</h3>
        {history.slice(0, 8).map((sale) => (
          <div key={sale.id} className="sale-item">
            <div className="sale-details">
              {Object.entries(sale.items).map(([prod, qty]) =>
                qty > 0 ? `${prod} x${qty}` : ''
              ).filter(Boolean).join(', ')} · {sale.time} {sale.date}
            </div>
            <div className="sale-total">${sale.total.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProductCard: React.FC<{
  product: typeof products[0];
  qty: number;
  onAdd: () => void;
  fullWidth?: boolean;
  prices: Record<ProductKey, number>;
}> = ({ product, qty, onAdd, fullWidth, prices }) => (
  <div
    className={`product-card ${fullWidth ? 'full-width' : ''}`}
    style={{ borderColor: product.color }}
    onClick={onAdd}
  >
    <div className="product-emoji">{product.emoji}</div>
    <div className="product-name">{product.name}</div>
    <div className="product-price">${prices[product.key].toLocaleString()}</div>
    {qty > 0 && <div className="product-badge">{qty}</div>}
  </div>
);

export default Ventas;