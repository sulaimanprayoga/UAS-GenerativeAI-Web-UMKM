// --- 1. INISIALISASI DATA ---
// Data menu diperbanyak menjadi 12 produk dengan deskripsi lengkap
const defaultProducts = [
    // MAKANAN
    { id: 1, name: 'Ayam Geprek Maba', type: 'makanan', price: 15000, cost: 10000, stock: 20, desc: 'Ayam geprek krispi dibalut sambal bawang super pedas. Diracik khusus buat mahasiswa yang butuh semangat nugas! Disajikan dengan nasi hangat dan lalapan segar.', img: 'img/ayamgeprek.jpg' },
    { id: 2, name: 'Nasi Goreng Skripsi', type: 'makanan', price: 18000, cost: 12000, stock: 15, desc: 'Nasi goreng bumbu rempah dengan telur mata sapi, suwiran ayam, dan kerupuk. Rasanya bikin tenang, setenang dosen pembimbing yang acc Bab 1 sampai Bab 5.', img: 'img/nasigoreng.jpg' },
    { id: 3, name: 'Mie Dok-Dok Kating', type: 'makanan', price: 12000, cost: 8000, stock: 25, desc: 'Mie kuah kental dengan bumbu medok khas warkop, dicampur telur rebus, sawi, dan sosis. Sangat nikmat dimakan pas hujan atau saat tanggal tua melanda anak kos.', img: 'img/miegoreng.jpg' },
    { id: 4, name: 'Pecel Lele Cumlaude', type: 'makanan', price: 17000, cost: 11000, stock: 18, desc: 'Lele goreng garing disajikan dengan sambal terasi khas lamongan, kol goreng, dan kemangi. Bikin makan lahap dan siap raih IPK 4.0!', img: 'img/pecellele.jpg' },
    { id: 5, name: 'Soto Daging Wisuda', type: 'makanan', price: 20000, cost: 14000, stock: 12, desc: 'Soto kuah bening rempah dengan potongan daging sapi empuk, soun, dan tauge. Dihidangkan dengan perasan jeruk nipis yang menyegarkan pikiran penat.', img: 'img/sotodaging.jpg' },
    { id: 6, name: 'Nasi Gila Ormawa', type: 'makanan', price: 16000, cost: 10000, stock: 15, desc: 'Campuran sosis, bakso, telur, dan ayam yang ditumis dengan bumbu kecap pedas manis, disiram di atas nasi panas. Super mengenyangkan setelah capek rapat organisasi.', img: 'img/nasigila.jpg' },

    // MINUMAN
    { id: 7, name: 'Kopi Susu Begadang', type: 'minuman', price: 12000, cost: 6000, stock: 30, desc: 'Perpaduan espresso kuat dengan susu creamy dan gula aren. Solusi tepat untuk menemani malam panjangmu mengejar deadline tugas kuliah.', img: 'img/kopisusu.jpg' },
    { id: 8, name: 'Es Teh Kampus', type: 'minuman', price: 5000, cost: 2000, stock: 50, desc: 'Minuman legendaris pelepas dahaga setelah panas-panasan jalan di area kampus. Wangi melatinya khas dan manisnya pas di kantong.', img: 'img/esteh.jpg' },
    { id: 9, name: 'Es Jeruk Revisi', type: 'minuman', price: 7000, cost: 3000, stock: 40, desc: 'Perasan jeruk manis asli dengan tambahan es batu yang dingin menyegarkan. Bikin adem kepala setelah dapat banyak coretan dari dosen pembimbing.', img: 'img/esjeruk.jpg' },
    { id: 10, name: 'Matcha Latte Anak Senja', type: 'minuman', price: 15000, cost: 8000, stock: 25, desc: 'Racikan bubuk matcha premium dengan susu segar. Rasanya earthy dan manis legit, cocok buat yang suka melamun sore hari di balkon kos-kosan.', img: 'img/matchalatte.jpg' },
    { id: 11, name: 'Kopi Hitam Dosen Killer', type: 'minuman', price: 8000, cost: 3000, stock: 20, desc: 'Kopi tubruk murni tanpa gula yang rasanya setajam teguran dosen killer. Ampuh bikin mata melek seharian penuh walau kurang tidur.', img: 'img/kopihitam.jpg' },
    { id: 12, name: 'Lemon Tea Sidang', type: 'minuman', price: 8000, cost: 4000, stock: 35, desc: 'Es teh dengan perasan lemon asli yang super segar. Memberikan efek lega dan plong, persis seperti perasaan setelah keluar dari ruang sidang skripsi.', img: 'img/lemontea.jpg' }
];

let products = JSON.parse(sessionStorage.getItem('products')) || defaultProducts;
let cart = JSON.parse(sessionStorage.getItem('cart')) || [];
let salesData = JSON.parse(sessionStorage.getItem('salesData')) || { omset: 0, profit: 0 };
let currentFilter = 'semua';
let searchKeyword = '';

function saveData() {
    sessionStorage.setItem('products', JSON.stringify(products));
    sessionStorage.setItem('cart', JSON.stringify(cart));
    sessionStorage.setItem('salesData', JSON.stringify(salesData));
}

function renderMenu() {
    const list = document.getElementById('product-list');
    list.innerHTML = '';

    products.forEach(p => {
        // Filter kategori
        if (currentFilter !== 'semua' && p.type !== currentFilter) return;
        
        // Filter pencarian (mengecek nama atau deskripsi)
        if (searchKeyword && !p.name.toLowerCase().includes(searchKeyword) && !p.desc.toLowerCase().includes(searchKeyword)) return;

        const isOutOfStock = p.stock <= 0;
        const badgeColor =
            p.type === 'makanan'
                ? 'bg-orange-100 text-orange-600'
                : 'bg-blue-100 text-blue-600';

        list.innerHTML += `
            <div class="bg-white rounded-2xl overflow-hidden shadow-md hover-scale border border-gray-100 relative group flex flex-col">
                <div class="relative overflow-hidden h-48 cursor-pointer" onclick="showDetail(${p.id})">
                    
                    <div class="absolute right-3 top-3 z-30">
                        <button onclick="event.stopPropagation(); alert('Menu ditambahkan ke favorit!');" class="bg-white w-10 h-10 rounded-full shadow-lg hover:bg-pink-500 hover:text-white transition flex items-center justify-center">
                            ❤
                        </button>
                    </div>
                    
                    ${p.id <= 3 ? `
                    <div class="absolute top-3 left-3 bg-pink-500 text-white text-xs px-3 py-1 rounded-full z-20 shadow">
                        🔥 Best Seller
                    </div>
                    ` : ''} 
                    
                    <img src="${p.img}" alt="${p.name}"
                        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${isOutOfStock ? 'grayscale opacity-60' : ''}">

                    ${isOutOfStock ? `
                            <div class="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-20">
                                <span class="text-white font-bold text-xl px-4 py-2 border-2 border-white rounded-lg transform rotate-[-15deg]">
                                    HABIS
                                </span>
                            </div>
                        ` : ''}
                </div>

                <div class="p-5 flex flex-col flex-grow">
                    <span class="text-xs uppercase font-bold px-3 py-1 rounded-full w-max ${badgeColor}">
                        ${p.type}
                    </span>

                    <h3 class="font-extrabold text-lg mt-3 text-gray-800 line-clamp-1 hover:text-blue-600 transition-colors">
                        ${p.name}
                    </h3>
                    <p class="text-yellow-500 mt-2">
                        ⭐⭐⭐⭐⭐ <span class="text-gray-500 text-sm">4.9</span>
                    </p>
                    
                    <div class="flex justify-between items-center mt-2 mb-4">
                        <p class="text-blue-600 font-black text-xl">
                            Rp ${p.price.toLocaleString('id-ID')}
                        </p>
                        <p class="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                            Stok: <span class="${isOutOfStock ? 'text-red-500 font-bold' : 'text-gray-800'}">${p.stock}</span>
                        </p>
                    </div>

                    <div class="mt-auto">
                        <button
                            onclick="addToCart(${p.id})"
                            ${isOutOfStock ? 'disabled' : ''}
                            class="w-full py-3 rounded-xl font-bold transition-all duration-300 ${isOutOfStock ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600 hover:shadow-lg hover:-translate-y-1'}">
                            ${isOutOfStock ? 'Stok Kosong' : '+ Keranjang'}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }); // <-- PERBAIKAN: Penutup forEach ditambahkan di sini

    // Render carousel setelah daftar produk selesai dibuat
    renderCarousel();

    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active-filter'));
    const filterButtons = document.querySelectorAll('.filter-btn');
    if(currentFilter === 'semua') filterButtons[0].classList.add('active-filter');
    if(currentFilter === 'makanan') filterButtons[1].classList.add('active-filter');
    if(currentFilter === 'minuman') filterButtons[2].classList.add('active-filter');

    updateCartCount();
}

function filterMenu(type) {
    currentFilter = type;
    renderMenu();
}

// --- 3. FITUR DETAIL PRODUK ---
function showDetail(id) {
    const p = products.find(prod => prod.id === id);
    if(!p) return;

    document.getElementById('detail-img').src = p.img;
    document.getElementById('detail-title').innerText = p.name;
    document.getElementById('detail-price').innerText = `Rp ${p.price.toLocaleString('id-ID')}`;
    document.getElementById('detail-desc').innerText = p.desc || 'Deskripsi belum tersedia.';

    const typeEl = document.getElementById('detail-type');
    typeEl.innerText = p.type;
    typeEl.className = `text-xs uppercase font-bold px-3 py-1 rounded-full w-max mb-4 ${p.type === 'makanan' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`;

    const isOutOfStock = p.stock <= 0;
    const stockEl = document.getElementById('detail-stock');
    stockEl.innerText = p.stock;
    stockEl.className = isOutOfStock ? 'font-bold text-red-500' : 'font-bold text-gray-800';
    
    const badgeHabis = document.getElementById('detail-badge-habis');
    isOutOfStock ? badgeHabis.classList.remove('hidden') : badgeHabis.classList.add('hidden');

    const btnAdd = document.getElementById('detail-btn-add');
    if (isOutOfStock) {
        btnAdd.disabled = true;
        btnAdd.innerText = "Stok Kosong";
        btnAdd.className = "w-full py-4 rounded-xl font-bold transition-all duration-300 bg-gray-200 text-gray-400 cursor-not-allowed";
        btnAdd.onclick = null;
    } else {
        btnAdd.disabled = false;
        btnAdd.innerText = "+ Tambah ke Keranjang";
        btnAdd.className = "w-full py-4 rounded-xl font-bold transition-all duration-300 bg-blue-500 text-white hover:bg-blue-600 hover:shadow-lg hover:-translate-y-1";
        btnAdd.onclick = () => addToCart(p.id);
    }

    document.getElementById('page-menu').classList.add('hidden');
    const pageDetail = document.getElementById('page-detail');
    pageDetail.classList.remove('hidden');
    pageDetail.classList.remove('fade-in');
    void pageDetail.offsetWidth; 
    pageDetail.classList.add('fade-in');
}

function closeDetail() {
    document.getElementById('page-detail').classList.add('hidden');
    const pageMenu = document.getElementById('page-menu');
    pageMenu.classList.remove('hidden');
    pageMenu.classList.remove('fade-in');
    void pageMenu.offsetWidth;
    pageMenu.classList.add('fade-in');
}

// --- 4. FITUR TRANSAKSI ---
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (product.stock > 0) {
        const cartItem = cart.find(item => item.id === id);
        if (cartItem) {
            if (cartItem.qty < product.stock) {
                cartItem.qty++;
            } else {
                alert('Maksimal stok yang tersedia sudah tercapai!');
                return;
            }
        } else {
            cart.push({ ...product, qty: 1 });
        }
        saveData();
        updateCartCount();
        renderCart();
        
        const cartCount = document.getElementById('cart-count');
        cartCount.classList.add('scale-150', 'bg-red-500');
        setTimeout(() => cartCount.classList.remove('scale-150', 'bg-red-500'), 300);
        
        if(!document.getElementById('page-detail').classList.contains('hidden')) {
             alert(`Sukses! ${product.name} telah ditambahkan ke keranjang.`);
        }
    }
}

function updateItemQty(id, change) {
    const cartItem = cart.find(item => item.id === id);
    const product = products.find(p => p.id === id);
    
    if (cartItem) {
        if (change === 1 && cartItem.qty >= product.stock) {
            alert('Maksimal stok tercapai!');
            return;
        }
        cartItem.qty += change;
        if (cartItem.qty <= 0) {
            cart = cart.filter(item => item.id !== id);
        }
        saveData();
        updateCartCount();
        renderCart();
    }
}

function updateCartCount() {
    document.getElementById('cart-count').innerText = cart.reduce((sum, item) => sum + item.qty, 0);
}

function renderCart() {
    const cartContainer = document.getElementById('cart-items');
    cartContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="text-center py-10 opacity-50">
                <p class="text-4xl mb-4">🛒</p>
                <p class="text-gray-500 font-medium">Keranjang masih kosong, yuk pesan!</p>
            </div>`;
    } else {
        cart.forEach(item => {
            const subtotal = item.price * item.qty;
            total += subtotal;
            cartContainer.innerHTML += `
                <div class="flex flex-col sm:flex-row items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 gap-4">
                    <div class="flex items-center gap-4 w-full sm:w-auto">
                        <img src="${item.img}" class="w-16 h-16 object-cover rounded-lg shadow-sm">
                        <div>
                            <h4 class="font-bold text-gray-800">${item.name}</h4>
                            <p class="text-sm text-blue-600 font-bold">Rp ${item.price.toLocaleString('id-ID')}</p>
                        </div>
                    </div>
                    <div class="flex items-center justify-between w-full sm:w-auto gap-4">
                        <div class="flex items-center bg-white rounded-lg shadow-sm border border-gray-200">
                            <button onclick="updateItemQty(${item.id}, -1)" class="px-3 py-1 text-red-500 font-bold hover:bg-red-50 rounded-l-lg">-</button>
                            <span class="px-3 font-bold text-gray-800">${item.qty}</span>
                            <button onclick="updateItemQty(${item.id}, 1)" class="px-3 py-1 text-green-500 font-bold hover:bg-green-50 rounded-r-lg">+</button>
                        </div>
                        <p class="font-extrabold text-gray-800 w-24 text-right">Rp ${subtotal.toLocaleString('id-ID')}</p>
                    </div>
                </div>
            `;
        });
    }
    document.getElementById('cart-total').innerText = total.toLocaleString('id-ID');
    document.getElementById('qris-total').innerText = total.toLocaleString('id-ID');
}

// --- 5. PEMBAYARAN QRIS ---
function showQRIS() {
    if (cart.length === 0) return alert('Keranjang masih kosong!');
    document.getElementById('modal-qris').classList.remove('hidden');
}

function closeQRIS() {
    document.getElementById('modal-qris').classList.add('hidden');
}

function processPayment() {
    cart.forEach(cartItem => {
        const prodIndex = products.findIndex(p => p.id === cartItem.id);
        if (prodIndex !== -1) {
            products[prodIndex].stock -= cartItem.qty;
            const itemOmset = cartItem.price * cartItem.qty;
            const itemProfit = (cartItem.price - cartItem.cost) * cartItem.qty;
            salesData.omset += itemOmset;
            salesData.profit += itemProfit;
        }
    });

    cart = [];
    saveData();
    closeQRIS();
    alert('✅ Pembayaran Sukses! Terima kasih.');
    
    renderMenu();
    renderCart();
    renderAdmin();
    switchTab('menu');
}

// --- 6. PANEL ADMIN ---
function renderAdmin() {
    const stockList = document.getElementById('admin-stock-list');
    stockList.innerHTML = '';

    products.forEach(p => {
        const lowStock = p.stock < 5;
        stockList.innerHTML += `
            <div class="flex justify-between items-center p-4 border rounded-xl ${lowStock ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'} transition-all">
                <div class="flex items-center gap-3">
                    <img src="${p.img}" class="w-12 h-12 object-cover rounded-md shadow-sm">
                    <div>
                        <p class="font-bold text-gray-800 line-clamp-1 text-sm md:text-base">${p.name}</p>
                        <p class="text-xs text-gray-500">Stok: <span class="font-black text-lg ${lowStock ? 'text-red-600' : 'text-green-600'}">${p.stock}</span></p>
                    </div>
                </div>
                <div class="flex space-x-1 bg-white rounded-lg shadow-sm border border-gray-200 p-1">
                    <button onclick="updateStock(${p.id}, -1)" class="w-8 h-8 flex items-center justify-center bg-gray-50 text-red-600 rounded hover:bg-red-100 font-bold transition-all">-</button>
                    <button onclick="updateStock(${p.id}, 1)" class="w-8 h-8 flex items-center justify-center bg-gray-50 text-green-600 rounded hover:bg-green-100 font-bold transition-all">+</button>
                </div>
            </div>
        `;
    });

    document.getElementById('admin-omset').innerText = salesData.omset.toLocaleString('id-ID');
    document.getElementById('admin-profit').innerText = salesData.profit.toLocaleString('id-ID');
}

function updateStock(id, change) {
    const prodIndex = products.findIndex(p => p.id === id);
    if (prodIndex !== -1) {
        if (products[prodIndex].stock + change < 0) return;
        products[prodIndex].stock += change;
        saveData();
        renderAdmin();
        renderMenu();
        
        const pageDetail = document.getElementById('page-detail');
        if (!pageDetail.classList.contains('hidden') && document.getElementById('detail-title').innerText === products[prodIndex].name) {
            showDetail(id); 
        }
    }
}

// --- 7. NAVIGASI TABS ---
function switchTab(tabId) {
    const sections = ['menu', 'cart', 'admin', 'detail'];
    
    sections.forEach(id => {
        const page = document.getElementById(`page-${id}`);
        const tabBtn = document.getElementById(`tab-${id}`);
        
        if (page) {
            if(id === tabId) {
                page.classList.remove('hidden');
                page.classList.remove('fade-in');
                void page.offsetWidth; 
                page.classList.add('fade-in');
                
                if(tabBtn) tabBtn.classList.add('tab-active');
            } else {
                page.classList.add('hidden');
                if(tabBtn) tabBtn.classList.remove('tab-active');
            }
        }
    });

    if(tabId === 'cart') renderCart();
    if(tabId === 'admin') renderAdmin();
}

function resetData() {
    if(confirm('⚠️ PERINGATAN! Yakin ingin menghapus semua rekap omset dan me-reset stok kembali seperti semula?')) {
        sessionStorage.clear();
        location.reload();
    }
}

// --- TAMBAHAN: RENDER CAROUSEL ---
function renderCarousel() {
    const track = document.getElementById('carousel-track');
    if (!track) return;
    
    // Kita duplikat array products agar loop terlihat mulus (infinite)
    const carouselItems = [...products, ...products]; 
    
    track.innerHTML = '';
    
    carouselItems.forEach((p, index) => {
        track.innerHTML += `
            <div class="carousel-item p-2" onclick="showDetail(${p.id})">
                <div class="bg-white rounded-xl shadow border border-gray-100 overflow-hidden h-full">
                    <img src="${p.img}" class="w-full h-24 object-cover">
                    <div class="p-2">
                        <h4 class="font-bold text-sm text-gray-800 truncate">${p.name}</h4>
                        <p class="text-xs text-blue-600 font-bold">Rp ${p.price.toLocaleString('id-ID')}</p>
                    </div>
                </div>
            </div>
        `;
    });
}

// Inisialisasi awal
renderMenu();
renderCart();
renderAdmin();

function searchMenu() {
    searchKeyword = document.getElementById("search-menu").value.toLowerCase();
    renderMenu();
}
// <-- PERBAIKAN: Kurung kurawal nyasar di bagian akhir sudah dihapus.