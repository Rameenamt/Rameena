import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Homepage = () => {
  const navigate = useNavigate();

  return (
    <section
      style={{
        backgroundImage: "url('https://img.freepik.com/premium-photo/scrapbooking-craft-materials-bright-background_392895-338616.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <h1 className="display-3 fw-bold bg-dark bg-opacity-75 p-3 rounded">
        Welcome to Handmade Craft Store 🎨
      </h1>
      <p className="lead bg-dark bg-opacity-50 p-2 rounded">
        Discover unique, handcrafted treasures made with love 💖
      </p>
      <button
        onClick={() => navigate("/product")}
        className="btn btn-warning btn-lg mt-3"
      >
        🛍 Shop Now
      </button>
    </section>
  );
};

export default Homepage;