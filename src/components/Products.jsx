import React ,{useEffect}from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.avif';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';


import image1 from '../assets/images/pimg1.jpg';
import image2 from '../assets/images/pimg2.jpg';
import image3 from '../assets/images/pimg3.avif';
import image4 from '../assets/images/pimg4.avif';
import image5 from '../assets/images/coimg2.avif';


import image6 from '../assets/images/pimg6.avif';
import image7 from '../assets/images/pimg7.avif';
import image8 from '../assets/images/pimg8.avif';
import image9 from '../assets/images/pimg9.avif';
import image10 from '../assets/images/pimg10.avif';
import image11 from '../assets/images/pimg11.avif';

import image12 from '../assets/images/oimg3.jpg';
import image13 from '../assets/images/oimg4.avif';




import AOS from 'aos';
import 'aos/dist/aos.css';





function Products() {

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);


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
      
      
      
          

<div class="py-5 text-center bg-white">
  <h2 class="fw-bold">
    OUR <span class="text-warning">MENU</span>
  </h2>

</div>

<div class="container py-5">
  <div class="row g-4">

    
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card h-100 shadow-sm">
        <img src={image6} class="card-img-top" alt="Burger"/>
        <div class="card-body text-center">
          <h6 class="fw-bold">French Fries</h6>
          <p class="text-success fw-bold">₹199</p>
          <button class="btn btn-warning btn-sm w-100">Add to Cart</button>
        </div>
      </div>
    </div>

    
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card h-100 shadow-sm">
        <img src={image7} class="card-img-top" alt="Pizza"/>
        <div class="card-body text-center">
          <h6 class="fw-bold">Cold drink</h6>
          <p class="text-success fw-bold">₹299</p>
          <button class="btn btn-warning btn-sm w-100">Add to Cart</button>
        </div>
      </div>
    </div>

    
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card h-100 shadow-sm">
        <img src={image8} class="card-img-top" alt="Chicken"/>
        <div class="card-body text-center">
          <h6 class="fw-bold">Chicken Wrap</h6>
          <p class="text-success fw-bold">₹349</p>
          <button class="btn btn-warning btn-sm w-100">Add to Cart</button>
        </div>
      </div>
    </div>

  
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card h-100 shadow-sm">
        <img src={image9} class="card-img-top" alt="Fries"/>
        <div class="card-body text-center">
          <h6 class="fw-bold">Browine</h6>
          <p class="text-success fw-bold">₹129</p>
          <button class="btn btn-warning btn-sm w-100">Add to Cart</button>
        </div>
      </div>
    </div>

    
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card h-100 shadow-sm">
        <img src={image10} class="card-img-top" alt="Nuggets"/>
        <div class="card-body text-center">
          <h6 class="fw-bold">Choco Lava</h6>
          <p class="text-success fw-bold">₹179</p>
          <button class="btn btn-warning btn-sm w-100">Add to Cart</button>
        </div>
      </div>
    </div>

    
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card h-100 shadow-sm">
        <img src={image11} class="card-img-top" alt="Drink"/>
        <div class="card-body text-center">
          <h6 class="fw-bold">Chicken Nuggets</h6>
          <p class="text-success fw-bold">₹79</p>
          <button class="btn btn-warning btn-sm w-100">Add to Cart</button>
        </div>
      </div>
    </div>

  </div>
</div>










  



    

        





    
      

<div class="container py-5">

  <div class="text-center mb-5">
    <h2 class="fw-bold">
      POPULAR <span class="text-warning">FOOD</span>
    </h2>
    <p class="text-muted">Our most loved food items</p>
  </div>

  
  <div class="row g-4"data-aos="fade-right">

    <div class="col-md-6">
      <div class="d-flex align-items-center bg-white p-4 rounded shadow-sm">
        <img src={image1}
             class="rounded-circle" width="120"/>
        <div class="ms-3">
          <h5>Chicken Burger</h5>
          <p class="mb-1">⭐⭐⭐⭐⭐</p>
          <strong>₹250</strong><br></br>
          <button class="btn btn-warning btn-sm mt-2">Order Now</button>
        </div>
      </div>
    </div>

    <div class="col-md-6"data-aos="fade-right">
      <div class="d-flex align-items-center bg-white p-4 rounded shadow-sm">
        <img src={image2}
             class="rounded-circle" width="120"/>
        <div class="ms-3">
          <h5> Cheese Burger</h5>
          <p class="mb-1">⭐⭐⭐⭐⭐</p>
          <strong>₹200</strong><br></br>
          <button class="btn btn-warning btn-sm mt-2">Order Now</button>
        </div>
      </div>
    </div>

    <div class="col-md-6 "data-aos="fade-right">
      <div class="d-flex align-items-center bg-white p-4 rounded shadow-sm">
        <img src={image3}
             class="rounded-circle" width="120"/>
        <div class="ms-3">
          <h5>Chicken Popcorn</h5>
          <p class="mb-1">⭐⭐⭐⭐</p>
          <strong>₹300</strong><br></br>
          <button class="btn btn-warning btn-sm mt-2">Order Now</button>
        </div>
      </div>
    </div>

    <div class="col-md-6 "data-aos="fade-right">
      <div class="d-flex align-items-center bg-white p-4 rounded shadow-sm">
        <img src={image4}
             class="rounded-circle" width="120"/>
        <div class="ms-3">
          <h5>Chicken Pizza</h5>
          <p class="mb-1">⭐⭐⭐⭐</p>
          <strong>₹120</strong><br></br>
          <button class="btn btn-warning btn-sm mt-2">Order Now</button>
        </div>
      </div>
    </div>

  </div>
</div>


<div class="bg-primary-subtle py-5">
  <div class="container">
    <div class="row align-items-center">

      <div class="col-md-6 text-center">
        <img src={image5}
             class="img-fluid" width="300"/>
      </div>

      <div class="col-md-6">
        <span class="badge bg-primary mb-2">Today</span>
        <h3>Special Combo Offer</h3>
        <p class="text-muted">
          Enjoy our special burger with exciting discounts.
        </p>
        <button class="btn btn-warning rounded-pill">
          View More
        </button>
      </div>

    </div>
  </div>
</div>





             

    

<div class="container py-5">
  <div class="row g-3">

    
    <div class="col-6 col-md-4">
      <div class="card text-white">
        <img src={image13}
             class="card-img" alt="cake special"/>
        <div class="card-img-overlay d-flex flex-column justify-content-end bg-dark bg-opacity-50">
          <h6 class="card-title mb-0">Cake Special</h6>
          <small>Every Friday</small>
        </div>
      </div>
    </div>

    
    <div class="col-6 col-md-4">
      <div class="card text-white">
        <img src={image12}
             class="card-img" alt="Order Online"/>
        <div class="card-img-overlay d-flex flex-column justify-content-end bg-dark bg-opacity-50">
          <h6 class="card-title mb-0">Order Online</h6>
          <small>9AM – 10PM</small>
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

export default  Products;

    
    







  



    

        















      
      