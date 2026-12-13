// This file adds the same footer to every page.

const footerArea = document.getElementById("site-footer");

if (footerArea) {
  footerArea.innerHTML = `
    <footer>
      <div class="footer-inner">
        <div>
          <a class="brand" href="index.html">GAME BOY ARCHIVE</a>
          <p>This website is about the original Game Boy and its classic games.</p>
          <p>This is for giving this legendry games and hardware a tribute.</p>
        </div>
      </div>
      <div class="footer-bottom">
        Copyright &copy; <span id="year"></span> Game Boy Archive
      </div>
    </footer>
  `;
}
