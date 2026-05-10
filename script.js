const inventory = [
    { name: "Galatasaray Away 25/26", price: "20,000", sizes: ["S", "M", "L", "XL"], type: "Club", img: "gala.jpg" },
    { name: "Inter Milan", price: "30,000", sizes: ["M", "L", "XXL"], type: "Club", img: "inter.jpg" },
    { name: "Liverpool Away", price: "20,000", sizes: ["S", "XL"], type: "Club", img: "livred.jpg" }
];

const grid = document.getElementById('jerseyGrid');
const searchInput = document.getElementById('searchInput');

function renderJerseys(data) {
    grid.innerHTML = data.map(item => `
        <div class="jersey-card">
            <img src="${item.img}" alt="${item.name}">
            <div class="card-details">
                <span class="type-badge">${item.type}</span>
                <h3>${item.name}</h3>
                <p class="price-tag">₦${item.price}</p>
                <div class="sizes">
                    ${item.sizes.map(s => `<span class="size-pill">${s}</span>`).join('')}
                </div>
                <button class="buy-btn" onclick="sendWhatsApp('${item.name}')">Order via WhatsApp</button>
            </div>
        </div>
    `).join('');
}

// Search Logic
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = inventory.filter(j => j.name.toLowerCase().includes(term));
    renderJerseys(filtered);
});

function sendWhatsApp(name) {
    const msg = encodeURIComponent(`Hello! I saw the ${name} on your site and want to buy it.`);
    window.open(`https://wa.me/234XXXXXXXXXX?text=${msg}`);
}

// Initial Load
renderJerseys(inventory);