// Tailwind Configuration
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: "#38bdf8", // Biru cerah
        dark: "#0f172a",
        darker: "#020617",
        cardBg: "#1e293b",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
};

// Navbar Scroll Logic
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add(
      "bg-darker/90",
      "backdrop-blur-md",
      "py-2",
      "border-b",
      "border-gray-800",
    );
  } else {
    navbar.classList.remove(
      "bg-darker/90",
      "backdrop-blur-md",
      "py-2",
      "border-b",
      "border-gray-800",
    );
  }
});