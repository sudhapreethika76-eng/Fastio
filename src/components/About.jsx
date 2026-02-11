import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.avif';
import image1 from '../assets/images/caimg2.avif';
import image2 from '../assets/images/oimg1.avif';

import image3 from '../assets/images/bimg1.jpg';
import image4 from '../assets/images/bimg2.avif';



import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';


function About() {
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
      
    



<section class="py-5 bg-light">
  <div class="container">
    <div class="row align-items-center">


      <div class="col-md-6 mb-4 mb-md-0">
        <img src={image1} class="img-fluid rounded" alt="Fast Food Shop"/>
      </div>

      
      <div class="col-md-6">
        <h2 class="fw-bold mb-3">About Our FASTIO</h2>
        <p class="text-muted">
          Welcome to <strong>Crunch Town</strong> — where every bite is packed with flavor!
          We are passionate about serving fresh, hot, and delicious fast food made with
          quality ingredients and a whole lot of love.
        </p>

        <p class="text-muted">
          From crispy fried chicken and juicy burgers to cheesy pizzas and golden fries,
          our menu is crafted to satisfy every craving. Whether you're hanging out with
          friends, enjoying family time, or grabbing a quick snack, we make every visit
          tasty and memorable.
        </p>

        
        <div class="row mt-4">
          <div class="col-6">
            <h5 class="fw-bold">✔ Fresh Ingredients</h5>
            <p class="small text-muted">Prepared daily for the best taste.</p>
          </div>

          <div class="col-6">
            <h5 class="fw-bold">✔ Fast Service</h5>
            <p class="small text-muted">Hot food served quickly.</p>
          </div>

          <div class="col-6">
            <h5 class="fw-bold">✔ Affordable Combos</h5>
            <p class="small text-muted">Great value for everyone.</p>
          </div>

          <div class="col-6">
            <h5 class="fw-bold">✔ Hygienic Kitchen</h5>
            <p class="small text-muted">Clean, safe, and trusted.</p>
          </div>
        </div>


    
          <Link to ="/Products" className="btn btn-dark mt-3">Explore Menu</Link>
      </div>

    </div>
  </div>
</section>






      


<section class="pb-5">
  <div class="container">
    <div class="bg-white rounded shadow p-5 text-center">

      <h3 class="fw-bold text-danger mb-3">EXPLORE SIGNATURE MENU</h3>

      <p class="text-muted mb-4">
        Discover our chef’s special burgers, crispy chicken, loaded fries,
        and refreshing drinks made fresh every day to satisfy your cravings.
      </p>

      <div class="d-flex justify-content-center gap-3 flex-wrap">
        <Link to="/Contact" className="btn btn-danger px-4 py-2 rounded-pill">
          Order Now
        </Link>

        <Link to ="/Products" class="btn btn-outline-danger px-4 py-2 rounded-pill">
          View Menu
        </Link>
      </div>

    </div>
  </div>
</section>


<section
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${image2})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '90vh',
        }}
      >
        <div className="bg-dark bg-opacity-50 p-5 rounded">
          <h5 className="display-4 fw-bold mb-2">Hungry? We are Already on the way</h5>
          
        </div>
      </section>



<br></br>





    <div class="text-center mb-5">
      <h2 class="fw-bold">Our Blog</h2>
      <p class="text-muted">Fresh stories, tasty updates, and food inspiration from our kitchen.</p>
    </div>

    <div class="row g-4">

      
      <div class="col-md-6">
        <div class="card border-0 shadow-sm h-100">
          <img src={image3} class="card-img-top" alt="Burger Blog"/>
          <div class="card-body">
            <h5 class="fw-bold">The Secret Behind Our Juicy Burgers</h5>
            <p class="text-muted small">
              We use freshly baked buns, premium patties, and hand-picked vegetables
              to create burgers that are rich in flavor and unforgettable in every bite.
            </p>
            <a href="#" class="btn btn-danger btn-sm">Read More</a>
          </div>
        </div>
      </div>

      
      <div class="col-md-6">
        <div class="card border-0 shadow-sm h-100">
          <img src={image4} class="card-img-top" alt="Chicken Blog"/>
          <div class="card-body">
            <h5 class="fw-bold">Why Everyone Loves Our Crispy Chicken</h5>
            <p class="text-muted small">
              Marinated with special spices and fried to golden perfection,
              our chicken delivers the perfect crunch outside and tenderness inside.
            </p>
            <a href="#" class="btn btn-danger btn-sm">Read More</a>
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

export default About;
