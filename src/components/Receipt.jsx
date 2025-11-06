import React from "react";

function Receipt({ items, initialMoney, currentMoney }) {
  const totalSpent = initialMoney - currentMoney;

  if (items.length === 0) {
    return null;
  }

  const formatMoney = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="receipt">
      <h2>Your Receipt</h2>

      {items.map((item) => {
        if (item.count > 0) {
          return (
            <div key={item.id} className="receipt-item">
              <span>
                {item.name} x {item.count}
              </span>

              <span style={{ color: "#2ecc71" }}>
                {formatMoney(item.price * item.count)}
              </span>
            </div>
          );
        }
        return null;
      })}

      <div className="receipt-total">
        <span>TOTAL</span>
        <span>{formatMoney(totalSpent)}</span>
      </div>
    </div>
  );
}

export default Receipt;
