
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>FOODX | Experience The Taste</title>

  <link rel="stylesheet" href="style.css">

  <!-- Three.js -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>

  <!-- GSAP -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>

</head>
<body>

  <div class="loader">
    <h1>FOOD<span>X.</span></h1>
    <div class="loader-line"></div>
  </div>

  <!-- NAVBAR -->
  <header>
    <a href="#" class="logo">FOOD<span>X.</span></a>

    <nav>
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#menu">Menu</a>
      <a href="#contact">Contact</a>
    </nav>

    <button class="cart-btn">
      CART <span id="cart-count">0</span>
    </button>

    <button class="menu-toggle" aria-label="Toggle navigation">☰</button>
  </header>

  <!-- HERO -->
  <section class="hero" id="home">

    <div class="hero-content">
      <p class="eyebrow">✦ THE ULTIMATE FOOD EXPERIENCE</p>

      <h1 class="hero-title">
        EAT FRESH.
        <br>
        LIVE <span>BETTER.</span>
      </h1>

      <p class="hero-description">
        Discover incredible flavors, fresh ingredients
        and delicious food made with passion.
      </p>

      <div class="hero-buttons">
        <a href="#menu" class="primary-btn">Explore Menu ↗</a>
        <a href="#about" class="text-btn">Discover More</a>
      </div>

      <div class="hero-rating">
        <h3>4.9/5</h3>
        <p>★★★★★</p>
        <small>Loved by food lovers</small>
      </div>
    </div>

    <div class="hero-visual">
      <div class="orange-circle"></div>

      <div id="burger-container"></div>

      <div class="floating-badge badge-one">
        <span>🔥</span> BEST SELLER
      </div>

      <div class="floating-badge badge-two">
        <span>100%</span> FRESH FOOD
      </div>

      <div class="hero-price">
        <small>STARTING FROM</small>
        <h2>₹199</h2>
      </div>
    </div>

    <div class="scroll-indicator">
      SCROLL TO EXPLORE ↓
    </div>

  </section>

  <!-- MARQUEE -->
  <div class="marquee">
    <div class="marquee-track">
      FRESH FOOD ✦ AMAZING TASTE ✦ GOOD VIBES ✦
      FRESH FOOD ✦ AMAZING TASTE ✦ GOOD VIBES ✦
    </div>
  </div>

  <!-- ABOUT -->
  <section class="about section" id="about">

    <div class="about-image reveal">
      <img
        src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000"
        alt="Delicious burger"
      >
      <div class="image-label">MADE WITH LOVE ❤️</div>
    </div>

    <div class="about-content reveal">
      <p class="eyebrow">OUR STORY</p>

      <h2>
        GOOD FOOD.
        <br>
        <span>GOOD MOOD.</span>
      </h2>

      <p>
        We believe great food brings people together.
        Every dish is prepared with fresh ingredients,
        creative flavors and a passion for perfection.
      </p>

      <a href="#menu" class="primary-btn">Discover Our Menu ↗</a>
    </div>

  </section>

  <!-- MENU -->
  <section class="menu section" id="menu">

    <div class="section-heading reveal">
      <p class="eyebrow">OUR BEST SELLERS</p>
      <h2>POPULAR <span>FOODS.</span></h2>
      <p>Delicious food. Unforgettable taste.</p>
    </div>

    <div class="menu-grid">

      <div class="food-card reveal">
        <div class="food-img">
          <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" alt="Burger">
          <span>BEST SELLER</span>
        </div>
        <div class="food-info">
          <h3>Classic Burger</h3>
          <p>Fresh vegetables & juicy patty</p>
          <div class="food-bottom">
            <h4>₹199</h4>
            <button class="add-btn" data-name="Classic Burger" data-price="199">+</button>
          </div>
        </div>
      </div>

      <div class="food-card reveal">
        <div class="food-img">
          <img src="https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600" alt="Pizza">
        </div>
        <div class="food-info">
          <h3>Italian Pizza</h3>
          <p>Cheesy and freshly baked</p>
          <div class="food-bottom">
            <h4>₹299</h4>
            <button class="add-btn" data-name="Italian Pizza" data-price="299">+</button>
          </div>
        </div>
      </div>

      <div class="food-card reveal">
        <div class="food-img">
          <img src="https://images.unsplash.com/photo-1562967914-608f82629710?w=600" alt="Fried chicken">
        </div>
        <div class="food-info">
          <h3>Crispy Chicken</h3>
          <p>Golden crispy chicken bites</p>
          <div class="food-bottom">
            <h4>₹249</h4>
            <button class="add-btn" data-name="Crispy Chicken" data-price="249">+</button>
          </div>
        </div>
      </div>

    </div>

  </section>

  <!-- PARALLAX SECTION -->
  <section class="parallax-section">
    <div class="parallax-content">
      <p class="eyebrow">MADE FOR FOOD LOVERS</p>
      <h2>ONE BITE.<br><span>ENDLESS HAPPINESS.</span></h2>
      <a href="#menu" class="primary-btn">Order Your Favorite ↗</a>
    </div>
  </section>

  <!-- CONTACT -->
  <section class="contact section" id="contact">
    <p class="eyebrow">READY TO EAT?</p>
    <h2>LET'S MAKE<br><span>YOU HUNGRY.</span></h2>
    <a href="#menu" class="primary-btn">Explore Food ↗</a>
  </section>

  <!-- CART TOAST -->
  <div class="toast" id="toast">Added to your cart!</div>

  <footer>
    <a href="#" class="logo">FOOD<span>X.</span></a>
    <p>© 2026 FOODX. All rights reserved.</p>
    <a href="#home">BACK TO TOP ↑</a>
  </footer>

  <script src="script.js"></script>

</body>
</html>
