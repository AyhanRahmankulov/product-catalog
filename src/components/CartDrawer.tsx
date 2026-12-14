import { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: Props) {
  const { items, totalPrice, totalCount, setQuantity, remove, clear } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <>
      <div className={`overlay ${isOpen ? 'overlay--visible' : ''}`} onClick={onClose} />
      <aside className={`drawer ${isOpen ? 'drawer--open' : ''}`} aria-hidden={!isOpen}>
        <header className="drawer__header">
          <h2>Cart ({totalCount})</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </header>

        {items.length === 0 ? (
          <p className="drawer__empty">Your cart is empty</p>
        ) : (
          <ul className="drawer__list">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="cart-item">
                <img src={product.thumbnail} alt="" />
                <div className="cart-item__info">
                  <p className="cart-item__title">{product.title}</p>
                  <p className="cart-item__price">{formatPrice(product.price)}</p>
                  <div className="qty">
                    <button onClick={() => setQuantity(product.id, quantity - 1)} aria-label="Decrease">
                      −
                    </button>
                    <span>{quantity}</span>
                    <button
                      onClick={() => setQuantity(product.id, quantity + 1)}
                      disabled={quantity >= product.stock}
                      aria-label="Increase"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button className="icon-btn" onClick={() => remove(product.id)} aria-label="Remove">
                  🗑
                </button>
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <footer className="drawer__footer">
            <div className="drawer__total">
              <span>Total</span>
              <strong>{formatPrice(totalPrice)}</strong>
            </div>
            <button className="btn btn--primary btn--block" onClick={() => alert('Demo project — no real checkout 🙂')}>
              Checkout
            </button>
            <button className="btn btn--ghost btn--block" onClick={clear}>
              Clear cart
            </button>
          </footer>
        )}
      </aside>
    </>
  );
}
