function formatRupiah(angka) {
  return angka.toLocaleString("id-ID");
}

// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector(".navbar-nav");
// ketika hamburger menu di klik
document.querySelector("#hamburger-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

// Toggle class active untuk search form
const searchForm = document.querySelector(".search-form");
const searchBox = document.querySelector("#search-box");

document.querySelector("#search-button").onclick = (e) => {
  searchForm.classList.toggle("active");
  searchBox.focus();
  e.preventDefault();
};

// Toggle class active untuk shopping cart
const shoppingCart = document.querySelector(".shopping-cart");
document.querySelector("#shopping-cart-button").onclick = (e) => {
  shoppingCart.classList.toggle("active");
  e.preventDefault();
};

// Klik di luar elemen
const hm = document.querySelector("#hamburger-menu");
const sb = document.querySelector("#search-button");
const sc = document.querySelector("#shopping-cart-button");

document.addEventListener("click", (e) => {
  if (!hm.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }

  if (!sb.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove("active");
  }

  if (!sc.contains(e.target) && !shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove("active");
  }
});

// Modal Box
// =====================
// MODAL DETAIL DINAMIS
// =====================
const modal = document.querySelector("#item-detail-modal");
const modalImg = modal.querySelector("img");
const modalTitle = modal.querySelector("h3");
const modalPrice = modal.querySelector(".product-price");
const modalDesc = modal.querySelector("p");

document.querySelectorAll(".item-detail-button").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();

    const card = btn.closest(".product-card");
    modalImg.src = card.querySelector("img").src;
    modalTitle.innerText = card.querySelector("h3").innerText;
    modalPrice.innerHTML = card.querySelector(".product-price").innerHTML;
    modalDesc.innerText =
      "premium eksklusif dengan bahan terbaik dan ketahanan aroma sepanjang hari.";

    modal.style.display = "flex";
  });
});

// close modal
modal.querySelector(".close-icon").onclick = (e) => {
  modal.style.display = "none";
  e.preventDefault();
};

// klik di luar modal
window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};

// =====================
// ADD PRODUCT TO CART
// =====================
// =====================
// ADD PRODUCT TO CART (FIXED)
// =====================
document.querySelectorAll(".product-icons a:first-child").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();

    const card = btn.closest(".product-card");
    const title = card.querySelector("h3").innerText;
    const priceNumber = parseInt(card.dataset.price);


    const img = card.querySelector("img").src;

    const item = document.createElement("div");
    item.classList.add("cart-item");

    item.innerHTML = `
      <img src="${img}">
      <div class="item-detail">
        <h3>${title}</h3>
        <div class="item-price" data-price="${priceNumber}">
          IDR ${priceNumber.toLocaleString("id-ID")}
        </div>
      </div>
      <i data-feather="trash-2" class="remove-item"></i>
    `;

    document.querySelector(".cart-items").appendChild(item);

    updateTotal(); // update total
    alert("Produk berhasil ditambahkan ke keranjang 🛒");

    feather.replace();
  });
});

// hapus item
document
  .querySelector(".shopping-cart")
  .addEventListener("click", function (e) {
    if (e.target.classList.contains("remove-item")) {
      e.target.parentElement.remove();
      updateTotal();
    }
  });

// =====================
// SEARCH PRODUCT
// =====================
searchBox.addEventListener("keyup", function () {
  const keyword = searchBox.value.toLowerCase();
  const products = document.querySelectorAll(".product-card, .menu-card");

  products.forEach((item) => {
    const title = item.innerText.toLowerCase();
    if (title.includes(keyword)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
});

function updateTotal() {
  let total = 0;
  document.querySelectorAll(".item-price").forEach(item => {
    total += parseInt(item.dataset.price);
  });
  document.querySelector("#cart-total").innerText =
    "IDR " + formatRupiah(total);
}

// =====================
// CHECKOUT SEDERHANA
// =====================
document
  .querySelector("#checkout-button")
  .addEventListener("click", function () {
    const items = document.querySelectorAll(".cart-item");

    if (items.length === 0) {
      alert("Keranjang masih kosong 🛒");
      return;
    }

    let message = "🧾 RINGKASAN BELANJA\n\n";
    let total = 0;

    items.forEach((item, index) => {
      const name = item.querySelector("h3").innerText;
      const price = parseInt(item.querySelector(".item-price").dataset.price);

      message += `${index + 1}. ${name} - IDR ${formatRupiah(price)}\n`;
      total += price;
    });

    message += `\nTotal Bayar: IDR ${formatRupiah(total)}`;
    message += `\n\nTerima kasih telah berbelanja ❤️`;

    alert(message);

    items.forEach((item) => item.remove());
    updateTotal();
  });


// =====================
// CONTACT FORM
// =====================
document
  .querySelector("#contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Pesan berhasil dikirim ✨ Terima kasih!");
    this.reset();
  });

updateTotal();
