import React, { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: 1,
      name: "MRF Cricket Bat",
      company: "MRF",
      category: "Bat",
      price: 5000,
      image: "https://thfvnext.bing.com/th/id/OIP.qq75G3acfr1wHXX_8aj3yAHaGJ?w=257&h=212&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    },
    {
      id: 2,
      name: "SG Test Ball",
      company: "SG",
      category: "Ball",
      price: 450,
      image: "https://thfvnext.bing.com/th/id/OIP.I3H1Pb-3o2If2Fosup29zQHaHc?w=191&h=192&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    },
    {
      id: 3,
      name: "SS Batting Gloves",
      company: "SS",
      category: "Gloves",
      price: 1200,
      image: "https://thfvnext.bing.com/th/id/OIP.BHlKhowdwhaM6LVRS8aVwQHaIq?w=167&h=195&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    },
    {
      id: 4,
      name: "Kookaburra Helmet",
      company: "Kookaburra",
      category: "Helmet",
      price: 2500,
      image: "https://thfvnext.bing.com/th/id/OIP.IWifN6YkOOMHInuLHVncGAHaHa?w=205&h=205&c=7&r=0&o=7&cb=thfvnextfalcon2&dpr=1.3&pid=1.7&rm=3",
    },
  ];

  const filteredProducts = products.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.company.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <header className="header">
        <h1>🏏 The Cricket Gallery</h1>
        <p>Your One Stop Cricket Store</p>

        <input
          type="text"
          placeholder="Search Products..."
          className="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="cart-box">
          🛒 Cart Items: {cart.length}
        </div>
      </header>

      <section className="products">
        {filteredProducts.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p>{item.company}</p>

            <span>{item.category}</span>

            <h2>₹{item.price}</h2>

            <button onClick={() => addToCart(item)}>
              Add To Cart
            </button>
          </div>
        ))}
      </section>

      <section className="bill-section">
        <h2>Billing Summary</h2>

        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          cart.map((item, index) => (
            <p key={index}>
              {item.name} - ₹{item.price}
            </p>
          ))
        )}

        <h3>Total Amount: ₹{total}</h3>

        <button
          className="bill-btn"
          onClick={() => window.print()}
        >
          Print Bill
        </button>
      </section>
    </div>
  );
}

export default App;