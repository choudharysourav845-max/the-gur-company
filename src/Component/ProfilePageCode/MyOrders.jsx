
import React from "react";
import { FaBoxOpen } from "react-icons/fa6";
import "./MyOrders.css";

const orders = [
  {
    id: "#TGC1024",
    date: "20 November 2026",
    product: "Organic Jaggery",
    amount: "₹590",
    status: "Delivered"
  },
  {
    id: "#TGC1025",
    date: "25 November 2026",
    product: "Natural Honey",
    amount: "₹295",
    status: "Processing"
  }
];

const MyOrders = () => {
  return (
    <section className="my-orders-section">
      <div className="my-orders-container">

        <div className="my-orders-heading">
          <span>YOUR PURCHASES</span>
          <h2>My Orders</h2>
          <p>Keep track of your recent purchases.</p>
        </div>

        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>

              <div className="order-top">
                <div>
                  <span>ORDER ID</span>
                  <h4>{order.id}</h4>
                </div>

                <span
                  className={`order-status ${order.status.toLowerCase()}`}
                  role="status"
                >
                  {order.status}
                </span>
              </div>

              <div className="order-bottom">
                <div className="order-product">
                  <div className="order-product-icon">
                    <FaBoxOpen aria-hidden="true" />
                  </div>
                  <div>
                    <span>ITEM</span>
                    <h4>{order.product}</h4>
                  </div>
                </div>

                <div className="order-meta">
                  <span>ORDER DATE</span>
                  <h4>{order.date}</h4>
                </div>

                <div className="order-meta order-total">
                  <span>TOTAL PAID</span>
                  <h4>{order.amount}</h4>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default MyOrders;
