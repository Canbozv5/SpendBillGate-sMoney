import React, { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Receipt from "./components/Receipt";
import "./App.css";

const INITIAL_BALANCE = 100000000000;

function App() {
  const [money, setMoney] = useState(INITIAL_BALANCE);

  const [items, setItems] = useState([]);

  return (
    <div className="App">
      <Header totalMoney={money} />

      <ProductList
        money={money}
        items={items}
        setItems={setItems}
        setMoney={setMoney}
      />

      <Receipt
        items={items}
        initialMoney={INITIAL_BALANCE}
        currentMoney={money}
      />
    </div>
  );
}

export default App;
