import React from "react";
import amar from "./components/Asserts/amar.jpeg";
import icon from "./components/Asserts/icon.png";
export default function Navbar() {
  return (
    <div>
      <div className="topp">
        <div className="top ">
          <a href="/home"><img src={icon} className="icon" alt="" /></a>
          Limited Time: Shop ₹5999+ & Get Extra 10% Off Instantly!*
          <div> Exclusive: First App Order? Enjoy 15% Off on ₹7999 </div>
        </div>
        <div className="up">
          Use Code: KOSKIILUV10div
          <div>Tap to download now!</div>
        </div>
      </div>

      <nav className="navbar navbar-expand-lg bg-body-tertiary ">
        <div className="container-fluid navbar">
          <a href="/main">
            <i
              style={{ fontSize: "27px" }}
              className="bi bi-house-heart-fill me-3"
            ></i>
          </a>
          <a className="nav-link active" aria-current="page" href="/home">
            SHOP NOW!
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a
                  className="nav-link active"
                  aria-current="page"
                  href="/download"
                >
                  DOWNLOAD APP
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/shipping">
                  {" "}
                  SHIPPING AND DELIVERY{" "}
                </a>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="/"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Generative AI
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <a className="dropdown-item" href="/chatbot">
                      AI Chatbot
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <a className="dropdown-item" href="/image">
                      Image To Text generative
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <a className="dropdown-item" href="/logo">
                      Logo Changer
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <a className="dropdown-item" href="/fassion">
                      Fashion_Ecommerce
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <a className="nav-link " aria-disabled="true" href="/sidenav">
                  Shop by Category
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link " aria-disabled="true"  href="/home">
                  SIZE CHART
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link " aria-disabled="true" href="/track">
                  TRACK YOUR ORDER
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link " aria-disabled="true" href="/contact">
                  CONTACT US
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link " aria-disabled="true" href="/faq">
                  FAQ'S
                </a>
              </li>
            </ul>
            <div className="/">
              <a href="https://www.instagram.com/amarnathreddy_333">
                <i
                  style={{ fontSize: "27px" }}
                  className="bi bi-instagram me-3"
                ></i>
              </a>
              <a href="https://www.youtube.com/@PalavaliAmarnathReddy">
                <i
                  style={{ fontSize: "27px" }}
                  className="bi bi-youtube me-3"
                ></i>
              </a>
              <a href="https://x.com/PalavaliR79734">
                <i
                  style={{ fontSize: "27px" }}
                  className="bi bi-twitter me-2"
                ></i>
              </a>
              <a href="/">
                <i
                  style={{ fontSize: "27px" }}
                  className="bi bi-facebook me-3"
                ></i>
              </a>
            </div>
            <div className="d-flex justify-content-between">
              <a type="button" className="btn btn-dark me-2 " href="/">
                Signup
              </a>
              <a href="/profile">
                <img className="amar" src={amar} alt="" />
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
