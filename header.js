// This file adds the same header to every page.

const headerArea = document.getElementById("site-header");

if (headerArea) {
  headerArea.innerHTML = `
    <header>
      <div class="nav-wrap">

        <a class="brand" href="index.html">
          <img src="Header_logo.png"
              alt="Game Boy Archive Logo"
              class="brand-logo">
        </a>

        <nav class="nav-links">
          <a href="index.html">Home</a>
          <a href="about.html">About</a>
          <a href="shop.html">Shop</a>
          <a href="contact.html">Contact</a>
        </nav>

      </div>
    </header>
  `;



}
