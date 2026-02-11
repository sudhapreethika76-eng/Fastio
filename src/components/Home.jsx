import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.avif';
import image1 from '../assets/images/caimg1.avif';
import image2 from '../assets/images/caimg4.jpg';

import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Home() {
  return (
    <>
    
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'orange' }}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
            FASTIO
          </Link>

          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/products" className="nav-link text-white">Products</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/about" className="nav-link text-white">About Us</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/contact" className="nav-link text-white">Contact Us</Link>
              </li>
            
          
        

      

      {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        
        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
      <section
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${image1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '90vh',
        }}
      >
        <div className="bg-dark bg-opacity-50 p-5 rounded">
          <h3 className="display-4 fw-bold mb-2">Where Hunger Meets Happiness</h3>
          <p className="lead mb-2">
            Explore our wide range of burgers, chicken, pizzas, snacks, and beverages.
          </p>
          <Link to="/products" className="btn btn-light btn-lg rounded-pill px-4">
            View Menu
          </Link>
        </div>
      </section>

      
      
          

<div class="container py-5">
  <div class="row g-3 justify-content-center">

  
    <div class="col-md-2 col-6">
      <div class="card text-center p-3 h-100">
        <i class="bi bi-bag-heart fs-2 mb-2"></i>
        <h6 class="mb-0">Fresh Ingredients</h6>
      </div>
    </div>

    
    <div class="col-md-2 col-6">
      <div class="card text-center p-3 h-100 bg-success text-white">
        <i class="bi bi-truck fs-2 mb-2"></i>
        <h6 class="mb-0">Fast Delivery</h6>
      </div>
    </div>

    
    <div class="col-md-2 col-6">
      <div class="card text-center p-3 h-100">
        <i class="bi bi-wifi fs-2 mb-2"></i>
        <h6 class="mb-0">Free Wi-Fi</h6>
      </div>
    </div>

    
    <div class="col-md-2 col-6">
      <div class="card text-center p-3 h-100">
        <i class="bi bi-fire fs-2 mb-2"></i>
        <h6 class="mb-0">Hot & Crispy</h6>
      </div>
    </div>


    <div class="col-md-2 col-6">
      <div class="card text-center p-3 h-100">
        <i class="bi bi-cup-straw fs-2 mb-2"></i>
        <h6 class="mb-0">Cold Drinks</h6>
      </div>
    </div>

  </div>
</div>







  

<div class="container py-5">

  
  <div class="text-center mb-4">
    <h3 class="mb-3">Discover Our Food Atmosphere</h3>

    <div class="card border-0 shadow-sm rounded-4 overflow-hidden">
      <img src={image2}
           class="img-fluid"
           alt="Food Image"/>
    </div>
  </div>


  <div class="row align-items-center mt-5">

    <div class="col-md-5 mb-4">
      <h4>What can you enjoy here?</h4>
      <p class="text-muted">
        Fresh burgers, crispy fried chicken, hot pizza, golden fries,
        and refreshing cold drinks made to satisfy every craving.
      </p>
      <Link to="/products" className="btn btn-success btn-lg rounded-pill px-4">
            View Menu
          </Link>
            
    </div>


    <div class="col-md-7">
      <div class="row g-3">

        <div class="col-6 col-md-4">
          <div class="card text-center p-3 h-100">
            <i class="bi bi-fire fs-3 text-success"></i>
            <small class="mt-2">Hot Burgers</small>
          </div>
        </div>

        <div class="col-6 col-md-4">
          <div class="card text-center p-3 h-100">
            <i class="bi bi-egg-fried fs-3 text-success"></i>
            <small class="mt-2">Fried Chicken</small>
          </div>
        </div>

        <div class="col-6 col-md-4">
          <div class="card text-center p-3 h-100">
            <i class="bi bi-pie-chart fs-3 text-success"></i>
            <small class="mt-2">Fresh Pizza</small>
          </div>
        </div>

        <div class="col-6 col-md-4">
          <div class="card text-center p-3 h-100">
            <i class="bi bi-cup-straw fs-3 text-success"></i>
            <small class="mt-2">Cold Drinks</small>
          </div>
        </div>

        <div class="col-6 col-md-4">
          <div class="card text-center p-3 h-100">
            <i class="bi bi-basket fs-3 text-success"></i>
            <small class="mt-2">Fries & Snacks</small>
          </div>
        </div>

        
        <div class="col-6 col-md-4">
          <div class="card text-center p-3 h-100 bg-success text-white">
            <i class="bi bi-plus fs-3"></i>

            <Link to="/products" className="btn btn-success btn-lg rounded-pill px-4">
            More items
          </Link>
            
          </div>
        </div>

      </div>
    </div>

  </div>
</div>







  
    
    
    <footer class="food-footer">
  

    <div class="row footer-top align-items-center">
      <div class="col-md-8">
        <h3 class="footer-brand">Flavour Street</h3>
        <br></br>
      </div>
      <br></br>

    <div class="row footer-content">

      <div class="col-6 col-md-3">
        <h4>Discover</h4>
        <ul>
          <li>Best Sellers</li>
          <li>Chef Specials</li>
          <li>Family Meals</li>
          <li>New Arrivals</li>
        </ul>
      </div>

      <div class="col-6 col-md-3">
        <h4>Menu</h4>
        <ul>
          <li>Fried Chicken</li>
          <li>Burgers & Wraps</li>
          <li>Pizza & Fries</li>
          <li>Hot & Cold Drinks</li>
        </ul>
      </div>

      <div class="col-6 col-md-3">
        <h4>Company</h4>
        <ul>
          <li>About Us</li>
          <li>Franchise</li>
          <li>Careers</li>
          <li>Customer Reviews</li>
        </ul>
      </div>

      <div class="col-6 col-md-3">
        <h4>Contact</h4>
        <ul>
          <li>Chennai, India</li>
          <li>+91 98765 43210</li>
          <li>support@flavourstreet.com</li>
          <li>Open 9AM – 11PM</li>
        </ul>
      </div>

    </div>

    <div class="footer-bottom">
      © 2026 Flavour Street. Made for food lovers ❤️
    </div>

  </div>
</footer>


      










      
      

          
    </>
  );
}

export default Home;
