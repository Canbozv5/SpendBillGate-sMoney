import React from "react";

function ProductItem({ product, money, items, setItems, setMoney }) {
  const itemInCart = items.find((item) => item.id === product.id);
  const count = itemInCart ? itemInCart.count : 0;

  const formatMoney = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const buyItem = () => {
    if (money < product.price) {
      return;
    }

    setMoney((prevMoney) => prevMoney - product.price);

    if (itemInCart) {
      setItems(
        items.map((item) =>
          item.id === product.id ? { ...item, count: item.count + 1 } : item
        )
      );
    } else {
      setItems([
        ...items,
        { id: product.id, name: product.name, price: product.price, count: 1 },
      ]);
    }
  };

  const sellItem = () => {
    if (count === 0) {
      return;
    }

    setMoney((prevMoney) => prevMoney + product.price);

    if (count === 1) {
      setItems(items.filter((item) => item.id !== product.id));
    } else {
      setItems(
        items.map((item) =>
          item.id === product.id ? { ...item, count: item.count - 1 } : item
        )
      );
    }
  };

  const isBuyDisabled = money < product.price;

  const isSellDisabled = count === 0;

  return (
    <div className="product-item">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="price">{formatMoney(product.price)}</p>

      <div className="controls">
        <button
          className="sell-btn"
          onClick={sellItem}
          disabled={isSellDisabled} // Gereksinim 5
        >
          Sell
        </button>

        <span className="count">{count}</span>

        <button
          className="buy-btn"
          onClick={buyItem}
          disabled={isBuyDisabled} // Gereksinim 6
        >
          Buy
        </button>
      </div>
    </div>
  );
}

export default ProductItem;
