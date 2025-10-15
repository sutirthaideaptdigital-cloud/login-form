import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import heroImage from "./assets/images/LogoA4-Black-1.png";
import Userdashboard from "./components/Userdashboard";
import Login from "./components/Login";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <Router>
      <nav>
        {/* Header Section */}
        <div className="navbar navbar-expand-lg navbar-light bg-light fixed-top">
          <div className="hd-top w-100 d-none d-lg-block">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-3 col-md-4 col-sm-12">
                  <div className="hd-logo text-start">
                    <img src={heroImage} alt="Logo" />
                  </div>
                </div>

                <div className="col-lg-6 col-md-4 col-sm-12">
                  <div className="hd-list">
                    <ul className="d-flex gap-4 list-unstyled">
                      <li><Link to="/">Home</Link></li>
                      <li><a href="#">Digital Learning</a></li>
                      <li><a href="#">Digital Communication</a></li>
                      <li><a href="#">Digital Films</a></li>
                      <li><a href="#">Insight</a></li>
                    </ul>
                  </div>
                </div>

                <div className="col-lg-3 col-md-4 col-sm-12">
                  <div className="hd-btn">
                    <ul className="d-flex gap-3 list-unstyled">
                      {/*FIX: Use /login instead of ./components/Login */}
                      <li><Link to="/login" className="common-btn">Login</Link></li>
                      <li><a href="#" className="common-btn2">Sign Up</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* ✅ ROUTES: This is what tells React which component to render */}
      <Routes>
        <Route path="/" element={<Userdashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
