import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.avif';

import image2 from '../assets/images/gimg1.avif';
import image3 from '../assets/images/gimg2.avif';
import image4 from '../assets/images/gimg3.avif';
import image5 from '../assets/images/gimg4.avif';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Contact() {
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
      
      
      
        

<div class="container py-5">
  <h2 class="text-center mb-4">Contact Us</h2>

  <div class="row">
    
  
    <div class="col-md-6">
      <form>
        <div class="mb-3">
          <label>Name</label>
          <input type="text" class="form-control" placeholder="Enter your name"/>
        </div>

        <div class="mb-3">
          <label>Email</label>
          <input type="email" class="form-control" placeholder="Enter your email"/>
        </div>

        <div class="mb-3">
          <label>Message</label>
          <textarea class="form-control" rows="4" placeholder="Your message"></textarea>
        </div>

        <button class="btn btn-danger">Send</button>
      </form>
    </div>
<br></br>
  
    <div class="col-md-6">
      <h5>Our Address</h5>
      <p>Crunch Town,<br></br>Chennai, India</p>

      <h5>Phone</h5>
      <p>+91 98765 43210</p>

      <h5>Email</h5>
      <p>info@crunchtown.com</p>
    </div>

  </div>
</div>










<section className="container my-5">

  <h5 className="text-center mb-4 fw-bold"> OUR GALLERY</h5>

  <div className="row g-3 justify-content-center">

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image2} className="img-fluid rounded" alt="Instagram 1"/>
    </div>

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image3} className="img-fluid rounded" alt="Instagram 2"/>
    </div>

    <div className="col-6 col-sm-4 col-md-3">
      <img src={image4} className="img-fluid rounded" alt="Instagram 1"/>
    </div>

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image5} className="img-fluid rounded" alt="Instagram 2"/>
    </div>

    

  </div>
  </section>









  
    
    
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

export default Contact;
