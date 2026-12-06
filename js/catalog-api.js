// P13 Siapkan DOM target dan status UI
const DATA_URL = "data/products.json";
const catalogStatus = document.querySelector("#catalog-status");
const produkGrid = document.querySelector("#produk-dinamis");
const produkRingkasan = document.querySelector("#produk-ringkasan");
const produkUnggulan = document.querySelector("#produk-unggulan");
const tombolFilter = document.querySelectorAll("[data-filter]");
const tombolFilterStok = document.querySelectorAll("[data-filter-stok]"); // P11 pengayaan: filter stok
const kategoriInfo = document.querySelector("#produk-kategori-info"); // P11 challenge: penghitung kategori

let products = [];
let activeCategory = "Semua";
let activeStock = "Semua"; // P11 pengayaan: filter stok

// P13 Buat async function loadProducts, Tambahkan helper status
function setStatus(state, message) {
    catalogStatus.className = "catalog-status";
    if (state) {
        catalogStatus.classList.add(state);
    }
    catalogStatus.textContent = message;
}

// P13 Buat async function loadProducts
async function loadProducts() {
    try {
        setStatus("loading", "Memuat data produk...");

        const response = await fetch(DATA_URL);

        if (!response.ok) {
            throw new Error(`HTTP status ${response.status}`);
        }

        products = await response.json();
        renderProducts();
        setStatus("success", `${products.length} produk berhasil dimuat.`);
    } catch (error) {
        setStatus("error", `Gagal memuat produk: ${error.message}`);
    }
}

// Penyesuaian projek: dua function ini disalin dari js/app.js (P09-P10)
// karena produk.html sekarang hanya memakai js/catalog-api.js
function formatRupiah(nilai) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(nilai);
}

function statusStok(stok) {
    if (stok === 0) {
        return { label: "Habis", className: "empty" };
    }

    if (stok <= 5) {
        return { label: "Stok terbatas", className: "warning" };
    }

    return { label: "Tersedia", className: "" };
}

// P13 Render products dan empat state UI
// createProductCard dan createEmptyState berasal dari P11 (buatElemenProduk dan buatEmptyState)
function createProductCard(product) {
    // const card = document.createElement("article");
    // card.classList.add("js-product-card");

    // P14 wrapper kolom Bootstrap, kartu di dalamnya
    const wrapper = document.createElement("article");
    wrapper.classList.add("col-md-6", "col-lg-4");

    const card = document.createElement("div");
    card.classList.add("card", "js-product-card", "h-100");

    const image = document.createElement("img");
    image.src = product.gambar;
    image.alt = product.nama;
    image.loading = "lazy";
    image.classList.add("product-image");

    const title = document.createElement("h3");
    title.textContent = product.nama;

    const category = document.createElement("p");
    category.classList.add("category-note");
    category.textContent = product.kategori;

    const price = document.createElement("p");
    price.classList.add("price");
    price.textContent = formatRupiah(product.harga);

    const stock = document.createElement("span");
    const status = statusStok(product.stok);
    stock.classList.add("stock-badge");
    if (status.className) {
        stock.classList.add(status.className);
    }
    stock.textContent = status.label;

    // P11 Uji remove element dan debugging
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Sembunyikan";
    removeButton.classList.add("ghost-button");

    removeButton.addEventListener("click", () => {
        // card.remove();
        // P14: hapus wrapper, bukan card
        wrapper.remove();    
        produkRingkasan.textContent = "Satu kartu disembunyikan dari tampilan sementara.";
    });

    // P14: append image, title, category, price, stock, removeButton ke card, lalu card ke wrapper
    card.append(image, title, category, price, stock, removeButton);
    wrapper.append(card);
    return wrapper;
}

function createEmptyState(kategori) {
    const empty = document.createElement("p");
    empty.classList.add("empty-state");
    empty.textContent = `Belum ada produk pada kategori ${kategori}.`;
    return empty;
}

// P13: Render produk berdasarkan hasil Fetch dan filter aktif
function renderProducts() {
    const filteredProducts = products.filter((product) => {
        const cocokKategori = activeCategory === "Semua" ||
            product.kategori === activeCategory;

        const cocokStok = activeStock === "Semua" ||
            statusStok(product.stok).label === activeStock;

        return cocokKategori && cocokStok;
    });

    produkGrid.replaceChildren();

    // Informasi kategori aktif
    if (kategoriInfo) {
        kategoriInfo.textContent =
            `Kategori ${activeCategory} menampilkan ${filteredProducts.length} produk.`;
    }

    // Informasi produk unggulan
    const unggulan = products.find((product) => product.unggulan === true);

    produkUnggulan.textContent = unggulan
        ? `Produk unggulan: ${unggulan.nama}`
        : "Belum ada produk unggulan.";

    // Empty state
    if (filteredProducts.length === 0) {
        const label = activeStock === "Semua"
            ? activeCategory
            : `${activeCategory} (${activeStock.toLowerCase()})`;

        produkGrid.append(createEmptyState(label));
        produkRingkasan.textContent = "0 produk ditemukan.";
        return;
    }

    // Render kartu produk
    filteredProducts.forEach((product) => {
        produkGrid.append(createProductCard(product));
    });

    produkRingkasan.textContent =
        `${filteredProducts.length} produk ditampilkan.`;
}

// Filter kategori
tombolFilter.forEach((button) => {
    button.addEventListener("click", (event) => {
        activeCategory = event.currentTarget.dataset.filter;

        tombolFilter.forEach((item) => item.classList.remove("is-active"));
        event.currentTarget.classList.add("is-active");

        renderProducts();
    });
});

// Filter stok
tombolFilterStok.forEach((button) => {
    button.addEventListener("click", (event) => {
        activeStock = event.currentTarget.dataset.filterStok;

        tombolFilterStok.forEach((item) => item.classList.remove("is-active"));
        event.currentTarget.classList.add("is-active");

        renderProducts();
    });
});

loadProducts();