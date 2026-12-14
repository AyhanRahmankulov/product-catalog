import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';
import type { Product } from '../types';

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  const { items, add } = useCart();
  const inCart = items.find((i) => i.product.id === product.id)?.quantity ?? 0;
  const oldPrice = product.price / (1 - product.discountPercentage / 100);
  const outOfStock = product.stock === 0 || inCart >= product.stock;

  return (
    <article className="product">
      <div className="product__image">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        {product.discountPercentage >= 10 && (
          <span className="product__sale">−{Math.round(product.discountPercentage)}%</span>
        )}
      </div>
      <div className="product__body">
        <p className="product__brand">{product.brand ?? product.category}</p>
        <h3 className="product__title">{product.title}</h3>
        <p className="product__rating" aria-label={`Rating ${product.rating} of 5`}>
          ★ {product.rating.toFixed(1)}
          <span> · {product.stock} in stock</span>
        </p>
        <div className="product__footer">
          <div>
            <span className="product__price">{formatPrice(product.price)}</span>
            {product.discountPercentage >= 10 && (
              <s className="product__old">{formatPrice(oldPrice)}</s>
            )}
          </div>
          <button className="btn btn--primary" onClick={() => add(product)} disabled={outOfStock}>
            {inCart ? `In cart (${inCart})` : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
