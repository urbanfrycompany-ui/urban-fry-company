
// ==========================================
// URBAN FRY COMPANY
// Main JavaScript & Animations
// ==========================================


// 1. WEBSITE LOADER

const loader = document.getElementById("loader");

window.addEventListener("load", () => {
  setTimeout(() => {
    if (loader) {
      loader.classList.add("hide");
    }
  }, 1200);
});

// Safety fallback: loader won't stay forever
setTimeout(() => {
  if (loader) {
    loader.classList.add("hide");
  }
}, 4000);


// 2. CURRENT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// 3. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    menuToggle.textContent =
      navLinks.classList.contains("show") ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
      menuToggle.textContent = "☰";
    });

  });
}


// 4. MENU DATA

const menuItems = [

  {
    name: "Chicken Biryani",
    price: 80,
    description: "A flavourful biryani favourite.",
    icon: "🍛"
  },

  {
    name: "Chicken Pakoda",
    price: 50,
    description: "A delicious crispy chicken snack.",
    icon: "🍗"
  },

  {
    name: "Chilli Chicken",
    price: 70,
    description: "A spicy and flavourful favourite.",
    icon: "🌶️"
  },

  {
    name: "Egg Noodles",
    price: 40,
    description: "Tasty noodles with egg.",
    icon: "🍜"
  },

  {
    name: "Chicken & Egg Mix Noodles",
    price: 60,
    description: "A satisfying chicken and egg combination.",
    icon: "🍜"
  },

  {
    name: "Chicken & Egg Mix Fried Rice",
    price: 80,
    description: "Delicious fried rice with chicken and egg.",
    icon: "🍚"
  },

  {
    name: "Dry Chicken Lollipop",
    price: 100,
    description: "Four pieces of chicken lollipop.",
    icon: "🍗"
  },

  {
    name: "Toss with Sauce Chicken Lollipop",
    price: 120,
    description: "Four pieces tossed with flavourful sauce.",
    icon: "🔥"
  },

  {
    name: "Masala Chicken Wings",
    price: 70,
    description: "Five pieces of masala chicken wings.",
    icon: "🍖"
  },

  {
    name: "Pepper Chicken Fry",
    price: 70,
    description: "A pepper-flavoured chicken favourite.",
    icon: "🌶️"
  }

];


// 5. GENERATE MENU CARDS

const menuGrid = document.getElementById("menuGrid");

if (menuGrid) {

  menuGrid.innerHTML = menuItems.map((item, index) => {

    const message = encodeURIComponent(
      `Hello Urban Fry Company! I would like to enquire about ${item.name}.`
    );

    const whatsappLink =
      `https://wa.me/917751055896?text=${message}`;

    return `

      <article class="menu-card reveal">

        <div class="menu-icon">
          ${item.icon}
        </div>

        <h3>${item.name}</h3>

        <p>${item.description}</p>

        <div class="menu-card-bottom">

          <span class="menu-price">
            ₹${item.price}
          </span>

          <a
            class="menu-order"
            href="${whatsappLink}"
            target="_blank"
            rel="noopener"
            aria-label="Enquire about ${item.name}"
          >
            ENQUIRE ↗
          </a>

        </div>

      </article>

    `;

  }).join("");

}


// 6. SCROLL REVEAL ANIMATION

function initializeReveal() {

  const revealElements =
    document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {

    revealElements.forEach(element => {
      element.classList.add("active");
    });

    return;
  }

  const observer = new IntersectionObserver(

    (entries, currentObserver) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("active");

          currentObserver.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }

  );

  revealElements.forEach(element => {
    observer.observe(element);
  });

}

initializeReveal();


// 7. FALLING RICE ANIMATION

const riceContainer =
  document.getElementById("riceParticles");

const reduceMotion =
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function createRiceGrain() {

  if (!riceContainer || reduceMotion) {
    return;
  }

  const grain = document.createElement("span");

  grain.className = "rice-fall";

  // Random horizontal position
  grain.style.left = `${35 + Math.random() * 30}%`;

  // Random animation duration
  grain.style.animationDuration =
    `${1.8 + Math.random() * 1.5}s`;

  // Random size
  const size = 3 + Math.random() * 4;

  grain.style.width = `${size}px`;
  grain.style.height = `${size * 2.5}px`;

  // Slight random rotation
  grain.style.transform =
    `rotate(${Math.random() * 360}deg)`;

  riceContainer.appendChild(grain);

  // Remove grain after animation
  setTimeout(() => {
    grain.remove();
  }, 4000);

}


// Start rice animation

if (!reduceMotion && riceContainer) {

  // Initial rice particles
  for (let i = 0; i < 12; i++) {

    setTimeout(() => {
      createRiceGrain();
    }, i * 150);

  }

  // Continuous animation
  setInterval(() => {
    createRiceGrain();
  }, 280);

}


// 8. NAVBAR SCROLL EFFECT

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  if (!navbar) return;

  if (window.scrollY > 50) {

    navbar.style.boxShadow =
      "0 8px 30px rgba(0,0,0,0.35)";

  } else {

    navbar.style.boxShadow = "none";

  }

}, { passive: true });


// 9. BUTTON CLICK FEEDBACK

document.querySelectorAll(".primary-button").forEach(button => {

  button.addEventListener("mouseenter", () => {
    button.style.transition = "0.3s ease";
  });

});


// ==========================================
// URBAN FRY COMPANY
// JAVASCRIPT INITIALIZED
// ==========================================

console.log("URBAN FRY COMPANY website initialized!");
console.log("Menu items loaded:", menuItems.length);
console.log("Animations initialized!");
