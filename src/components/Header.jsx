import React from "react";
import BillGatesImage from "../assets/images/billgates.jpg";
import App from "../App";

function Header({ totalMoney }) {
  const formatMoney = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="header">
      <div className="profile-image">
        <img src={BillGatesImage} alt="Bill Gates" />
      </div>
      <h1>Spend Bill Gates' Money</h1>
      <div className="money-bar">{formatMoney(totalMoney)}</div>
    </div>
  );
}

export default Header;
