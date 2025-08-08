import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Product = () => {
  const products = [
    { id: 1, name: "Babyhug DIY Jewellery", price: 187, image: "https://cdn.fcglcdn.com/brainbees/images/products/583x720/19454103a.webp" },
    { id: 2, name: "Hand-painted Vase", price: 149, image: "https://www.thisiscolossal.com/wp-content/uploads/2022/02/hiebert-9-640x450.jpg" },
    { id: 3, name: "Photo Frame", price: 399, image: "https://i.ytimg.com/vi/x7Bn5pB6gNg/maxresdefault.jpg" },
    { id: 4, name: "Pink flower bouquet", price: 199, image: "https://i.etsystatic.com/24235963/r/il/86db53/4933236161/il_300x300.4933236161_1az1.jpg" },
    { id: 5, name: "Hand Bags", price: 349, image: "https://www.indetexx.com/wp-content/uploads/2022/12/Bags-for-sale.jpg" },
    { id: 6, name: "Somerset Craft", price: 199, image: "https://somersetcrafts.com/wp-content/uploads/2023/11/christmas-felt-robin-900x800.jpg" },
  ];

  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState("");
  const [location, setLocation] = useState("");
  const [showCODInfo, setShowCODInfo] = useState(false);
  const [error, setError] = useState("");

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(cart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increaseQuantity = (id) => {
    setCart(cart.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  };

  const decreaseQuantity = (id) => {
    setCart(cart.map((item) => item.id === id ? { ...item, quantity: item.quantity - 1 } : item).filter((item) => item.quantity > 0));
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const buyNow = () => {
    if (cart.length === 0) {
      setError("🛑 Cart is empty!");
      setShowCODInfo(false);
    } else if (!address || !location) {
      setError("📍 Please enter your address and location.");
      setShowCODInfo(false);
    } else {
      setError("");
      setShowCODInfo(true);
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <div className="container mt-5 mb-5">
        <div className="row">
          {/* Products */}
          <div className="col-md-8 d-flex flex-wrap">
            {products.map((p) => (
              <div key={p.id} className="card m-2 shadow" style={{ width: "16rem" }}>
                <img src={p.image} className="card-img-top" height="200" alt={p.name} />
                <div className="card-body">
                  <h5 className="card-title">{p.name}</h5>
                  <p className="card-text">₹{p.price}</p>
                  <button className="btn btn-primary" onClick={() => addToCart(p)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart */}
          <div className="col-md-4">
            <h4>🛒 Cart</h4>
            <ul className="list-group">
              {cart.map((item) => (
                <li key={item.id} className="list-group-item">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <strong>{item.name}</strong>
                      <br />
                      ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
                    </div>
                    <div className="btn-group">
                      <button className="btn btn-sm btn-outline-secondary" onClick={() => decreaseQuantity(item.id)}>
                        -
                      </button>
                      <button className="btn btn-sm btn-outline-secondary" onClick={() => increaseQuantity(item.id)}>
                        +
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => removeFromCart(item.id)}>
                        ❌
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <h5 className="mt-2">Total: ₹{total}</h5>

            {/* Address Fields */}
            <input
              className="form-control mt-3"
              type="text"
              placeholder="Enter your address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <input
              className="form-control mt-2"
              type="text"
              placeholder="Enter your location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            {/* Update Button - Refreshes page */}
            <button
              className="btn btn-info mt-3 w-100"
              onClick={() => window.location.reload()}
            >
              🔄 Update
            </button>

            {/* Buy Now Button */}
            <button className="btn btn-success mt-2 w-100" onClick={buyNow}>
              Buy Now
            </button>

            {error && <div className="alert alert-danger mt-3">{error}</div>}
            {showCODInfo && (
              <div className="alert alert-success mt-3" style={{ whiteSpace: "pre-line" }}>
                ✅ Cash on Delivery Selected
                {"\n"}📦 Your order will be delivered to:
                {"\n"}📍 {address}, {location}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-4">
        <p className="mb-1">© 2025 Handmade Craft Store | Designed with ❤ by Rameena</p>
        <p className="mb-0">
          📧 Email:{" "}
          <a href="mailto:craftstore@example.com" className="text-warning">
            craftstore@example.com
          </a>{" "}
          | 📞 Phone:{" "}
          <a href="tel:+919876543210" className="text-warning">
            +91 98765 43210
          </a>
        </p>
      </footer>
    </>
  );
};

export default Product;