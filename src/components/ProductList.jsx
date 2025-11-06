import React from "react";
import { products } from "../data/products";
import ProductItem from "./ProductItem";

function ProductList({ money, items, setItems, setMoney }) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductItem
          key={product.id}
          product={product}
          money={money}
          items={items}
          setItems={setItems}
          setMoney={setMoney}
        />
      ))}
    </div>
  );
}

export default ProductList;
