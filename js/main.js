/* ==========================================================================
   BookQuest - Interactividad basica
   (Menu movil, selector de tema oscuro, carrito y validacion de busqueda)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* ------------------------------------------------------------------------
     1. Menu hamburguesa movil (abrir/cerrar, aria-expanded y tecla Escape)
     ------------------------------------------------------------------------ */
  var menuBtn = document.getElementById("menu-toggle");
  var mainNav = document.getElementById("main-nav");

  function setMenuState(isOpen) {
    mainNav.classList.toggle("is-open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
  }

  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = !mainNav.classList.contains("is-open");
      setMenuState(isOpen);
    });

    /* Cerrar el menu movil con Escape y devolver el foco al boton */
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
        setMenuState(false);
        menuBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Selector de modo oscuro con estado aria-pressed
     ------------------------------------------------------------------------ */
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  var savedTheme = localStorage.getItem("bookquest-theme");

  if (savedTheme === "dark") {
    root.classList.add("theme-dark");
  } else if (savedTheme === "light") {
    root.classList.add("theme-light");
  }

  function isDarkActive() {
    var isSystemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return (
      root.classList.contains("theme-dark") ||
      (isSystemDark && !root.classList.contains("theme-light"))
    );
  }

  function syncThemeButton() {
    if (!themeBtn) return;
    var dark = isDarkActive();
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.setAttribute(
      "aria-label",
      dark ? "Desactivar modo oscuro" : "Activar modo oscuro"
    );
  }

  syncThemeButton();

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      if (isDarkActive()) {
        root.classList.remove("theme-dark");
        root.classList.add("theme-light");
        localStorage.setItem("bookquest-theme", "light");
      } else {
        root.classList.remove("theme-light");
        root.classList.add("theme-dark");
        localStorage.setItem("bookquest-theme", "dark");
      }
      syncThemeButton();
    });
  }

  /* ------------------------------------------------------------------------
     3. Anadir al carrito con confirmacion visual y para lector (aria-live)
     ------------------------------------------------------------------------ */
  var addToCartBtn = document.getElementById("add-to-cart-btn");
  var cartCount = document.getElementById("cart-count");
  var cartLink = document.getElementById("cart-link");
  var cartFeedback = document.getElementById("cart-feedback");

  if (addToCartBtn && cartCount && cartFeedback) {
    addToCartBtn.addEventListener("click", function () {
      var total = parseInt(cartCount.textContent, 10) + 1;
      cartCount.textContent = String(total);

      if (cartLink) {
        cartLink.setAttribute(
          "aria-label",
          "Carrito de la compra, " + total + " artículos"
        );
      }

      cartFeedback.textContent =
        "✓ Dune (Edición Coleccionista) añadido al carrito. Total: " +
        total +
        " artículos.";
    });
  }

  /* ------------------------------------------------------------------------
     4. Validacion del buscador en busqueda.html (error en texto + ARIA)
     ------------------------------------------------------------------------ */
  var searchForm = document.getElementById("page-search-form");
  var searchInput = document.getElementById("page-search");
  var searchError = document.getElementById("search-error");

  if (searchForm && searchInput && searchError) {
    searchForm.addEventListener("submit", function (event) {
      if (searchInput.value.trim() === "") {
        event.preventDefault();
        searchInput.setAttribute("aria-invalid", "true");
        searchError.textContent =
          "⚠ Escribe un título, autor o género antes de buscar.";
        searchError.hidden = false;
        searchInput.focus();
      }
    });

    searchInput.addEventListener("input", function () {
      if (searchInput.value.trim() !== "") {
        searchInput.removeAttribute("aria-invalid");
        searchError.textContent = "";
        searchError.hidden = true;
      }
    });
  }
});
