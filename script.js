// Scroll to Order Section
function scrollToOrder() {
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

// WhatsApp link
function openWhatsApp() {
  window.open("https://wa.me/243XXXXXXXXX", "_blank");
}

// Order Form Handling
document.getElementById("orderForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let product = document.getElementById("product").value;
  let quantity = document.getElementById("quantity").value;

  document.getElementById("confirmation").innerText =
    `✅ Thank you ${name}! Your order of ${quantity} × ${product} has been received. We’ll contact you at ${phone}.`;
  
  document.getElementById("orderForm").reset();
});

// Fade-in animation on scroll
const faders = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
  faders.forEach(fader => {
    const rect = fader.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      fader.classList.add('visible');
    }
  });
});