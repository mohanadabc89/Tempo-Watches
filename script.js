// ---------- 1. Live watch in the hero ----------
const hourHand = document.getElementById("hour-hand");
const minuteHand = document.getElementById("minute-hand");
const secondHand = document.getElementById("second-hand");

let lastSecond = 0;
let turns = 0;

function updateClock() {
  const now = new Date();
  const s = now.getSeconds();
  const m = now.getMinutes();
  const h = now.getHours() % 12;

  if (s < lastSecond) { turns += 1; }
  lastSecond = s;
  secondHand.style.setProperty("--r", turns * 360 + s * 6 + "deg");
  minuteHand.style.setProperty("--r", m * 6 + s * 0.1 + "deg");
  hourHand.style.setProperty("--r", h * 30 + m * 0.5 + "deg");
}
updateClock();
setInterval(updateClock, 1000);

// ---------- 2. Filter the collection ----------
const filterButtons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const chosen = button.getAttribute("data-filter");

    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");

    cards.forEach(function (card) {
      const category = card.getAttribute("data-category");
      if (chosen === "all" || chosen === category) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// ---------- 3. Cart ----------
let count = 0;
let total = 0;

const countText = document.getElementById("cart-count");
const totalText = document.getElementById("cart-total");
const message = document.getElementById("cart-message");

function refreshCart() {
  countText.textContent = count;
  totalText.textContent = total;
  message.textContent = count === 0
    ? "Your cart is empty."
    : "You have " + count + " watch(es) in your cart.";
}

document.querySelectorAll(".add").forEach(function (button) {
  button.addEventListener("click", function () {
    const card = button.closest(".card");
    total += Number(card.getAttribute("data-price"));
    count += 1;
    button.textContent = "Added";
    refreshCart();
  });
});

document.getElementById("clear-btn").addEventListener("click", function () {
  count = 0;
  total = 0;
  document.querySelectorAll(".add").forEach(function (b) { b.textContent = "Add to cart"; });
  refreshCart();
});

document.getElementById("checkout-btn").addEventListener("click", function () {
  if (count === 0) {
    message.textContent = "Add a watch first.";
    window.alert("Add a watch first.");
  } else {
    message.textContent = "Order placed! Total: $" + total;
    window.alert("Order placed! Total: $" + total);
  }
});

// ---------- 4. Tap the watch to wind it (gears spin faster) ----------
document.getElementById("hero-watch").addEventListener("click", function () {
  this.classList.toggle("fast");
});
