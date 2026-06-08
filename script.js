// Data tiket yang tersedia (rute lengkap)
const availableRoutes = [
    { id: 1, from: "Kisaran", to: "Tanjung Balai", moda: "Bus Eksekutif", departure: "06:30", price: 50000, duration: "2 jam", seats: 40 },
    { id: 2, from: "Kisaran", to: "Tanjung Balai", moda: "Bus Eksekutif", departure: "12:00", price: 50000, duration: "2 jam", seats: 40 },
    { id: 3, from: "Kisaran", to: "Tanjung Balai", moda: "Bus Eksekutif", departure: "17:30", price: 50000, duration: "2 jam", seats: 40 },
    { id: 4, from: "Kisaran", to: "Batubara", moda: "Mini Bus", departure: "07:00", price: 25000, duration: "1 jam 10 menit", seats: 20 },
    { id: 5, from: "Kisaran", to: "Batubara", moda: "Mini Bus", departure: "10:15", price: 25000, duration: "1 jam 10 menit", seats: 20 },
    { id: 6, from: "Kisaran", to: "Batubara", moda: "Mini Bus", departure: "14:45", price: 25000, duration: "1 jam 10 menit", seats: 20 },
    { id: 7, from: "Kisaran", to: "Medan", moda: "Bus Patas AC", departure: "05:00", price: 80000, duration: "3 jam 45 menit", seats: 45 },
    { id: 8, from: "Kisaran", to: "Medan", moda: "Bus Patas AC", departure: "12:00", price: 80000, duration: "3 jam 45 menit", seats: 45 },
    { id: 9, from: "Tanjung Balai", to: "Batubara", moda: "Bus Ekonomi AC", departure: "05:45", price: 35000, duration: "1 jam 30 menit", seats: 35 },
    { id: 10, from: "Tanjung Balai", to: "Pematangsiantar", moda: "Kereta api", departure: "07:15", price: 65000, duration: "2 jam 20 menit", seats: 100 }
];

// Data kursi yang sudah dipesan (simulasi)
let bookedSeats = {
    1: ["A1", "A2"],
    4: ["B1"],
    7: ["C3", "C4"]
};

// Keranjang belanja
let cart = [];

// Pesanan yang sudah checkout
let myBookings = [];

// Fungsi render halaman booking (pencarian tiket)
function renderBookingPage() {
    return `
        <div class="page-content">
            <h2 style="font-size: 1.8rem; color: #0A2E4D; margin-bottom: 0.5rem;">
                <i class="fas fa-ticket-alt"></i> Pesan Tiket Transportasi
            </h2>
            <p style="margin-bottom: 1.5rem; color:#2E577A;">Cari dan pesan tiket perjalanan Anda dengan mudah</p>
            
            <!-- Form Pencarian -->
            <div style="background: white; border-radius: 1.5rem; padding: 1.5rem; margin-bottom: 2rem; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem;">
                    <div class="form-group">
                        <label><i class="fas fa-map-marker-alt"></i> Dari</label>
                        <select id="searchFrom">
                            <option value="">Pilih Kota Asal</option>
                            <option value="Kisaran">Kisaran</option>
                            <option value="Tanjung Balai">Tanjung Balai</option>
                            <option value="Batubara">Batubara</option>
                            <option value="Medan">Medan</option>
                            <option value="Pematangsiantar">Pematangsiantar</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-map-pin"></i> Tujuan</label>
                        <select id="searchTo">
                            <option value="">Pilih Kota Tujuan</option>
                            <option value="Kisaran">Kisaran</option>
                            <option value="Tanjung Balai">Tanjung Balai</option>
                            <option value="Batubara">Batubara</option>
                            <option value="Medan">Medan</option>
                            <option value="Pematangsiantar">Pematangsiantar</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-calendar"></i> Tanggal</label>
                        <input type="date" id="searchDate" value="${new Date().toISOString().split('T')[0]}">
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-users"></i> Penumpang</label>
                        <input type="number" id="searchPassengers" value="1" min="1" max="10">
                    </div>
                </div>
                <button class="btn-primary" id="searchRoutesBtn" style="margin-top: 1rem; width: 100%; justify-content: center;">
                    <i class="fas fa-search"></i> Cari Tiket
                </button>
            </div>
            
            <!-- Hasil Pencarian -->
            <div id="searchResults"></div>
            
            <!-- Keranjang Belanja -->
            <div id="cartSection" style="margin-top: 2rem;"></div>
        </div>
    `;
}

// Render hasil pencarian tiket
function renderSearchResults(from, to, date, passengers) {
    const filtered = availableRoutes.filter(route => 
        (from === "" || route.from === from) && 
        (to === "" || route.to === to)
    );
    
    if (filtered.length === 0) {
        return `<div style="text-align: center; padding: 2rem; color: #666;">Tidak ada tiket ditemukan untuk rute tersebut.</div>`;
    }
    
    return `
        <h3><i class="fas fa-bus"></i> Hasil Pencarian (${filtered.length} tiket ditemukan)</h3>
        <div style="display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem;">
            ${filtered.map(route => `
                <div style="background: white; border-radius: 1rem; padding: 1rem; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border: 1px solid #e0eef9;">
                    <div>
                        <strong><i class="fas fa-route"></i> ${route.from} → ${route.to}</strong><br>
                        <small><i class="fas fa-bus"></i> ${route.moda} | <i class="fas fa-clock"></i> ${route.departure} | <i class="fas fa-hourglass-half"></i> ${route.duration}</small>
                    </div>
                    <div>
                        <span style="font-size: 1.5rem; font-weight: bold; color: #0A2E4D;">Rp${route.price.toLocaleString()}</span><br>
                        <button class="btn-secondary" onclick="addToCart(${route.id})" style="margin-top: 0.5rem;">
                            <i class="fas fa-cart-plus"></i> Pesan
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Render keranjang belanja
function renderCart() {
    if (cart.length === 0) {
        return `
            <div style="text-align: center; padding: 2rem; background: white; border-radius: 1rem;">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; color: #ccc;"></i>
                <p>Keranjang belanja kosong</p>
            </div>
        `;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    return `
        <h3><i class="fas fa-shopping-cart"></i> Keranjang Belanja <span class="badge">${cart.length} item</span></h3>
        <div style="background: white; border-radius: 1rem; padding: 1rem; margin-top: 1rem;">
            ${cart.map((item, idx) => `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #eee;">
                    <div>
                        <strong>${item.from} → ${item.to}</strong><br>
                        <small>${item.moda} | ${item.departure} | ${item.quantity}x tiket</small>
                    </div>
                    <div>
                        <span style="font-weight: bold;">Rp${(item.price * item.quantity).toLocaleString()}</span>
                        <button class="btn-secondary" onclick="removeFromCart(${idx})" style="margin-left: 1rem; padding: 0.3rem 0.8rem;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('')}
            <div style="margin-top: 1rem; text-align: right; font-size: 1.2rem; font-weight: bold;">
                Total: Rp${total.toLocaleString()}
            </div>
            <button class="btn-primary" id="checkoutBtn" style="margin-top: 1rem; width: 100%; justify-content: center;">
                <i class="fas fa-credit-card"></i> Lanjut ke Pembayaran
            </button>
        </div>
    `;
}

// Fungsi global untuk add to cart
window.addToCart = function(routeId) {
    const route = availableRoutes.find(r => r.id === routeId);
    if (route) {
        const existingItem = cart.find(item => item.id === routeId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...route, quantity: 1 });
        }
        renderCartSection();
        alert(`${route.from} → ${route.to} ditambahkan ke keranjang!`);
    }
};

window.removeFromCart = function(index) {
    cart.splice(index, 1);
    renderCartSection();
};

function renderCartSection() {
    const cartSection = document.getElementById('cartSection');
    if (cartSection) {
        cartSection.innerHTML = renderCart();
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', showPaymentModal);
        }
    }
}

function showPaymentModal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const modalHtml = `
        <div id="paymentModal" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000;">
            <div style="background: white; border-radius: 1.5rem; padding: 2rem; max-width: 500px; width: 90%; max-height: 80vh; overflow-y: auto;">
                <h3><i class="fas fa-credit-card"></i> Pembayaran</h3>
                <p>Total pembayaran: <strong>Rp${total.toLocaleString()}</strong></p>
                
                <div class="form-group">
                    <label>Nama Penumpang</label>
                    <input type="text" id="passengerName" placeholder="Nama lengkap" value="Rangga Arya Samudra">
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="passengerEmail" placeholder="Email" value="rangga@universitasroyal.ac.id">
                </div>
                <div class="form-group">
                    <label>No. Telepon</label>
                    <input type="tel" id="passengerPhone" placeholder="No. HP" value="081397530776">
                </div>
                
                <div class="payment-method">
                    <div class="payment-card" data-method="transfer">
                        <i class="fas fa-university"></i>
                        <div>Transfer Bank</div>
                    </div>
                    <div class="payment-card" data-method="qris">
                        <i class="fas fa-qrcode"></i>
                        <div>QRIS</div>
                    </div>
                    <div class="payment-card" data-method="credit">
                        <i class="fas fa-credit-card"></i>
                        <div>Kartu Kredit</div>
                    </div>
                </div>
                
                <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                    <button class="btn-secondary" id="closeModalBtn" style="flex:1;">Batal</button>
                    <button class="btn-primary" id="confirmPaymentBtn" style="flex:1;">Konfirmasi Pembayaran</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    
    // Pilih metode pembayaran
    document.querySelectorAll('.payment-card').forEach(card => {
        card.addEventListener('click', () => {
            document.querySelectorAll('.payment-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
        });
    });
    
    document.getElementById('closeModalBtn').addEventListener('click', () => {
        document.getElementById('paymentModal').remove();
    });
    
    document.getElementById('confirmPaymentBtn').addEventListener('click', () => {
        const name = document.getElementById('passengerName').value;
        const email = document.getElementById('passengerEmail').value;
        const phone = document.getElementById('passengerPhone').value;
        const selectedPayment = document.querySelector('.payment-card.selected');
        const method = selectedPayment ? selectedPayment.getAttribute('data-method') : 'transfer';
        
        if (!name) {
            alert('Harap isi nama penumpang');
            return;
        }
        
        // Simpan pesanan
        const booking = {
            id: Date.now(),
            date: new Date().toISOString(),
            items: [...cart],
            total: total,
            passenger: { name, email, phone },
            paymentMethod: method,
            status: 'confirmed'
        };
        myBookings.push(booking);
        
        // Kosongkan keranjang
        cart = [];
        
        document.getElementById('paymentModal').remove();
        renderCartSection();
        alert(`Pembayaran berhasil! Tiket Anda telah dikonfirmasi.\nKode Booking: #${booking.id}`);
        
        // Tanyakan apakah ingin lihat pesanan
        if (confirm('Lihat pesanan Anda sekarang?')) {
            switchToPage('mybookings');
        }
    });
}

// Render halaman My Bookings
function renderMyBookingsPage() {
    if (myBookings.length === 0) {
        return `
            <div class="page-content">
                <h2><i class="fas fa-receipt"></i> Pesanan Saya</h2>
                <div style="text-align: center; padding: 3rem; background: white; border-radius: 1rem;">
                    <i class="fas fa-ticket-alt" style="font-size: 4rem; color: #ccc;"></i>
                    <p>Belum ada pemesanan tiket</p>
                    <button class="btn-primary" id="goToBookingBtn"><i class="fas fa-shopping-cart"></i> Pesan Tiket Sekarang</button>
                </div>
            </div>
        `;
    }
    
    return `
        <div class="page-content">
            <h2><i class="fas fa-receipt"></i> Pesanan Saya</h2>
            <p style="margin-bottom: 1.5rem;">Total ${myBookings.length} pesanan</p>
            ${myBookings.map(booking => `
                <div class="booking-item">
                    <div style="display: flex; justify-content: space-between; flex-wrap: wrap;">
                        <div>
                            <strong><i class="fas fa-hashtag"></i> Kode Booking: #${booking.id}</strong><br>
                            <small><i class="fas fa-calendar"></i> Tanggal: ${new Date(booking.date).toLocaleString('id-ID')}</small><br>
                            <small><i class="fas fa-user"></i> Penumpang: ${booking.passenger.name}</small><br>
                            <small><i class="fas fa-credit-card"></i> Metode: ${booking.paymentMethod === 'transfer' ? 'Transfer Bank' : booking.paymentMethod === 'qris' ? 'QRIS' : 'Kartu Kredit'}</small>
                        </div>
                        <div style="text-align: right;">
                            <span class="badge" style="background: #0A2E4D; color: white;">${booking.status === 'confirmed' ? '✓ Terkonfirmasi' : 'Pending'}</span>
                            <div style="font-size: 1.3rem; font-weight: bold; color: #0A2E4D; margin-top: 0.5rem;">Rp${booking.total.toLocaleString()}</div>
                        </div>
                    </div>
                    <hr style="margin: 1rem 0;">
                    ${booking.items.map(item => `
                        <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 0.5rem;">
                            <span>${item.from} → ${item.to} (${item.moda})</span>
                            <span>${item.quantity}x tiket = Rp${(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                    `).join('')}
                </div>
            `).join('')}
        </div>
    `;
}

// Render halaman Profil
function renderProfilePage() {
    return `
        <div class="page-content">
            <h2 style="font-size: 1.8rem; color: #0A2E4D;"><i class="fas fa-user-circle"></i> Profil Pengguna</h2>
            <div class="profile-card">
                <div class="profile-avatar">
                    <i class="fas fa-user-graduate"></i>
                </div>
                <h2>Rangga Arya Samudra</h2>
                <p style="color: #2E577A;"><i class="fas fa-envelope"></i> rangga.arya@student.universitasroyal.ac.id</p>
                <hr style="margin: 1.5rem 0;">
                <div style="text-align: left;">
                    <div class="info-item"><i class="fas fa-university"></i> <strong>Program Studi:</strong> Sistem Informasi</div>
                    <div class="info-item"><i class="fas fa-chalkboard-user"></i> <strong>Dosen Pengampu:</strong> Ibu Dewi Maharani, S.Kom., M.Kom.</div>
                    <div class="info-item"><i class="fas fa-building"></i> <strong>Universitas:</strong> Universitas Royal</div>
                    <div class="info-item"><i class="fas fa-id-card"></i> <strong>NIM:</strong> 24220388</div>
                    <div class="info-item"><i class="fas fa-phone"></i> <strong>No. Telepon:</strong> 081397530776</div>
                    <div class="info-item"><i class="fab fa-whatsapp"></i> <strong>No. WhatsApp:</strong> 081397530776</div>
                </div>
                <hr style="margin: 1.5rem 0;">
                <h4><i class="fas fa-trophy"></i> Statistik Perjalanan</h4>
                <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 1rem;">
                    <div><strong>${myBookings.length}</strong><br>Pesanan</div>
                    <div><strong>${myBookings.reduce((sum, b) => sum + b.items.reduce((s, i) => s + i.quantity, 0), 0)}</strong><br>Tiket Terbeli</div>
                    <div><strong>Rp${myBookings.reduce((sum, b) => sum + b.total, 0).toLocaleString()}</strong><br>Total Belanja</div>
                </div>
            </div>
        </div>
    `;
}

// Event handler untuk halaman booking
function attachBookingEvents() {
    const searchBtn = document.getElementById('searchRoutesBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const from = document.getElementById('searchFrom').value;
            const to = document.getElementById('searchTo').value;
            const date = document.getElementById('searchDate').value;
            const passengers = document.getElementById('searchPassengers').value;
            const resultsDiv = document.getElementById('searchResults');
            resultsDiv.innerHTML = renderSearchResults(from, to, date, passengers);
        });
    }
    renderCartSection();
}

// Render halaman lain yang sudah ada
function renderHomePage() {
    return `
        <div class="page-content">
            <div class="hero-section">
                <div class="hero-title">Selamat Datang di <span style="color:#0A2E4D;">K-Transport</span></div>
                <div class="hero-sub">Solusi transportasi modern, cepat & terintegrasi. Nikmati perjalanan nyaman dengan armada terbaik se-Indonesia.</div>
                <button class="btn-primary" id="exploreBtn"><i class="fas fa-arrow-right"></i> Jelajahi Layanan</button>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 1.5rem; justify-content: space-between; margin-top: 1rem;">
                <div style="flex:1; min-width: 180px; background: white; border-radius: 1.2rem; padding: 1.5rem; text-align: center; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
                    <i class="fas fa-users" style="font-size: 2rem; color:#0A2E4D;"></i>
                    <h3>1M+</h3>
                    <p>Pelanggan puas</p>
                </div>
                <div style="flex:1; min-width: 180px; background: white; border-radius: 1.2rem; padding: 1.5rem; text-align: center; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
                    <i class="fas fa-map-marked-alt" style="font-size: 2rem; color:#0A2E4D;"></i>
                    <h3>50+ Kota</h3>
                    <p>Tersedia rute</p>
                </div>
                <div style="flex:1; min-width: 180px; background: white; border-radius: 1.2rem; padding: 1.5rem; text-align: center; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
                    <i class="fas fa-clock" style="font-size: 2rem; color:#0A2E4D;"></i>
                    <h3>24/7</h3>
                    <p>Layanan darurat</p>
                </div>
            </div>
            <div style="margin-top: 2rem; background: #E9F2FA; border-radius: 1rem; padding: 1.2rem; text-align: center;">
                <i class="fas fa-bullhorn"></i> <strong>Promo Spesial:</strong> Diskon 20% untuk tiket antarkota bulan ini!
            </div>
        </div>
    `;
}

function renderServicesPage() {
    return `
        <div class="page-content">
            <h2 style="font-size: 1.8rem; color: #0A2E4D; margin-bottom: 0.5rem;"><i class="fas fa-bus-alt"></i> Layanan Unggulan</h2>
            <p style="margin-bottom: 1.8rem; color: #2E577A;">Nikmati berbagai moda transportasi dengan standar premium dan harga bersahabat.</p>
            <div class="services-grid">
                <div class="service-card">
                    <i class="fas fa-bus"></i>
                    <h3>Bus Rapid Transit</h3>
                    <p>Rute ekspres di 15 kota, AC, WiFi, dan kursi nyaman.</p>
                    <span class="badge">Mulai Rp15k</span>
                </div>
                <div class="service-card">
                    <i class="fas fa-taxi"></i>
                    <h3>Taksi & Ride Hailing</h3>
                    <p>K-Transport Go, harga transparan, sopir profesional.</p>
                    <span class="badge">24 Jam</span>
                </div>
                <div class="service-card">
                    <i class="fas fa-train"></i>
                    <h3>Kereta Cepat K-Express</h3>
                    <p>Perjalanan antar kota super cepat, ketepatan waktu 98%.</p>
                    <span class="badge">Garansi</span>
                </div>
                <div class="service-card">
                    <i class="fas fa-ship"></i>
                    <h3>Transportasi Laut</h3>
                    <p>Ferry modern antar pulau, kapal kargo & penumpang.</p>
                    <span class="badge">Promo Travel</span>
                </div>
                <div class="service-card">
                    <i class="fas fa-bicycle"></i>
                    <h3>Bike Sharing</h3>
                    <p>Stasiun tersebar di area perkotaan, ramah lingkungan.</p>
                </div>
                <div class="service-card">
                    <i class="fas fa-truck-moving"></i>
                    <h3>Logistik & Kargo</h3>
                    <p>Pengiriman barang cepat, realtime tracking.</p>
                </div>
            </div>
            <div style="margin-top: 2rem; padding: 1rem; background: #FFFFFF; border-radius: 1rem; border-left: 4px solid #0A2E4D;">
                <i class="fas fa-star-of-life" style="color:#0A2E4D;"></i> <strong>Keunggulan kami:</strong> armada bersih, aplikasi pemesanan mudah, serta dukungan pelanggan siaga.
            </div>
        </div>
    `;
}

function renderSchedulePage() {
    return `
        <div class="page-content">
            <h2 style="font-size: 1.8rem; color: #0A2E4D; margin-bottom: 0.3rem;"><i class="fas fa-clock"></i> Jadwal Keberangkatan Sumatera Utara</h2>
            <p style="margin-bottom: 1.5rem; color:#2E577A;">Rute unggulan K-Transport di wilayah Sumatera Utara, menghubungkan Kisaran, Tanjung Balai, Batubara, dan sekitarnya.</p>
            <table class="schedule-table">
                <thead>
                    <tr><th>Rute</th><th>Moda</th><th>Berangkat</th><th>Tiba</th><th>Harga (mulai)</th></tr>
                </thead>
                <tbody>
                    <tr onclick="switchToPage('booking')" style="cursor: pointer;"><tr>Kisaran - Tanjung Balai</td><td>Bus Eksekutif</td><td>06:30, 12:00, 17:30</td><td>2 jam</td><td>Rp50k</td></tr>
                    <tr onclick="switchToPage('booking')" style="cursor: pointer;"><tr>Kisaran - Batubara (Limapuluh)</td><td>Mini Bus</td><td>07:00, 10:15, 14:45, 18:30</td><td>1 jam 10 menit</td><td>Rp25k</td></tr>
                    <tr onclick="switchToPage('booking')" style="cursor: pointer;"><td>Tanjung Balai - Batubara</td><td>Bus Ekonomi AC</td><td>05:45, 09:20, 13:10, 16:50</td><td>1 jam 30 menit</td><td>Rp35k</td></tr>
                    <tr onclick="switchToPage('booking')" style="cursor: pointer;"><td>Kisaran - Medan</td><td>Bus Patas AC</td><td>05:00, 08:30, 12:00, 15:30, 19:00</td><td>3 jam 45 menit</td><td>Rp80k</td></tr>
                </tbody>
            </table>
            <div style="margin-top: 1.8rem; background: #EFF5FC; border-radius: 1rem; padding: 1rem;">
                <i class="fas fa-mobile-alt"></i> <strong>K-Transport App:</strong> Booking tiket, cek jadwal realtime, dan e-ticket langsung dari ponsel. Klik pada baris jadwal untuk memesan!
            </div>
        </div>
    `;
}

function renderContactPage() {
    return `
        <div class="page-content">
            <h2 style="font-size: 1.8rem; color:#0A2E4D;"><i class="fas fa-envelope-open-text"></i> Hubungi Kami</h2>
            <p style="margin-bottom: 1.5rem;">Tim kami siap membantu 24/7. Kirim pesan atau kunjungi kantor pusat.</p>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.8rem;">
                <div class="contact-form">
                    <form id="contactFormSimulate">
                        <div class="form-group">
                            <label>Nama Lengkap</label>
                            <input type="text" placeholder="contoh: Andi Saputra" required id="contactName">
                        </div>
                        <div class="form-group">
                            <label>Email</label>
                            <input type="email" placeholder="email@domain.com" required id="contactEmail">
                        </div>
                        <div class="form-group">
                            <label>Pesan / Pertanyaan</label>
                            <textarea rows="3" placeholder="Tulis pesan Anda..."></textarea>
                        </div>
                        <button type="button" class="btn-primary" id="sendMessageBtn" style="width:100%; justify-content: center;"><i class="fas fa-paper-plane"></i> Kirim Pesan</button>
                    </form>
                </div>
                <div class="info-kontak">
                    <h3><i class="fas fa-map-pin"></i> Pusat Layanan</h3>
                    <div class="info-item"><i class="fas fa-building"></i> <span>Jl. Cokroaminoto, Sumatra Utara</span></div>
                    <div class="info-item"><i class="fas fa-phone-alt"></i> <span>+62 21 1234 5678</span></div>
                    <div class="info-item"><i class="fas fa-envelope"></i> <span>support@k-transport.co.id</span></div>
                    <div class="info-item"><i class="fab fa-whatsapp"></i> <span>081397530776 (Chat Only)</span></div>
                    <hr style="margin: 1rem 0; border-color:#cde1f0;">
                    <p><i class="fas fa-clock"></i> Senin-Minggu : 08.00 - 22.00 WIB (cs online)</p>
                    <p><i class="fas fa-globe"></i> Media sosial: @ktransport_id</p>
                </div>
            </div>
        </div>
    `;
}

const pageRenderers = {
    home: renderHomePage,
    services: renderServicesPage,
    schedule: renderSchedulePage,
    booking: renderBookingPage,
    mybookings: renderMyBookingsPage,
    profile: renderProfilePage,
    contact: renderContactPage
};

const contentContainer = document.getElementById('dynamicContent');
let currentPage = 'home';

window.switchToPage = function(pageId) {
    if (!pageRenderers[pageId]) return;
    currentPage = pageId;
    contentContainer.innerHTML = pageRenderers[pageId]();
    attachPageSpecificEvents(pageId);
    updateActiveMenu(pageId);
    document.title = `K-Transport | ${pageId === 'home' ? 'Beranda' : pageId === 'services' ? 'Layanan' : pageId === 'schedule' ? 'Jadwal' : pageId === 'booking' ? 'Pesan Tiket' : pageId === 'mybookings' ? 'Pesananku' : pageId === 'profile' ? 'Profil' : 'Kontak'}`;
};

function attachPageSpecificEvents(pageId) {
    if (pageId === 'home') {
        const exploreBtn = document.getElementById('exploreBtn');
        if (exploreBtn) exploreBtn.addEventListener('click', () => switchToPage('services'));
    } 
    else if (pageId === 'contact') {
        const sendBtn = document.getElementById('sendMessageBtn');
        if (sendBtn) {
            const newSendBtn = sendBtn.cloneNode(true);
            sendBtn.parentNode.replaceChild(newSendBtn, sendBtn);
            newSendBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const nama = document.getElementById('contactName')?.value.trim();
                const email = document.getElementById('contactEmail')?.value.trim();
                if (!nama || !email) {
                    alert("Harap isi nama dan email terlebih dahulu.");
                    return;
                }
                alert(`Terima kasih ${nama}, pesan Anda telah terkirim! Tim K-Transport akan segera menghubungi ${email}.`);
                const form = document.getElementById('contactFormSimulate');
                if(form) form.reset();
            });
        }
    }
    else if (pageId === 'booking') {
        attachBookingEvents();
    }
    else if (pageId === 'mybookings') {
        const goToBookingBtn = document.getElementById('goToBookingBtn');
        if (goToBookingBtn) goToBookingBtn.addEventListener('click', () => switchToPage('booking'));
    }
}

function updateActiveMenu(pageId) {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        if (btn.getAttribute('data-page') === pageId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function initNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const page = btn.getAttribute('data-page');
            if (page && pageRenderers[page]) switchToPage(page);
        });
    });
}

// ======================= CHATBOT CUSTOMER SERVICE =======================

// Data FAQ untuk chatbot
const faqData = {
    "cara pesan tiket": "Untuk memesan tiket, Anda dapat:\n1. Klik menu 'Pesan Tiket'\n2. Cari rute yang diinginkan\n3. Pilih jadwal dan tambahkan ke keranjang\n4. Lanjutkan ke pembayaran\n5. Isi data penumpang dan konfirmasi",
    "pembayaran": "Kami menerima pembayaran melalui:\n• Transfer Bank (BCA, Mandiri, BRI, BNI)\n• QRIS (Semua aplikasi e-wallet)\n• Kartu Kredit (Visa/Mastercard)\nPembayaran aman dan terenkripsi.",
    "refund": "Kebijakan refund:\n• Pembatalan H-7: refund 100%\n• Pembatalan H-3: refund 50%\n• Pembatalan H-1: refund 25%\n• Pembatalan H-0: tidak ada refund\nHubungi CS untuk proses refund.",
    "jadwal": "Jadwal keberangkatan dapat dilihat di menu 'Jadwal'. Kami melayani rute di Sumatera Utara seperti Kisaran, Tanjung Balai, Batubara, Medan, dan sekitarnya.",
    "diskon": "Promo aktif:\n• Diskon 20% untuk tiket antarkota\n• Diskon 10% untuk pembelian 5 tiket\n• Diskon member setiap bulan\nPantau menu Beranda untuk info promo terbaru!",
    "bagasi": "Setiap penumpang berhak membawa:\n• Bagasi kabin: 7kg\n• Bagasi besar: 20kg (bus) / 30kg (kereta)\nKelebihan bagasi dikenakan biaya tambahan.",
    "jam operasional": "CS online: 08:00 - 22:00 WIB (Senin-Minggu)\nLayanan darurat: 24/7 via telepon +62 813 9753 0776",
    "ubah tiket": "Perubahan jadwal/reschedule:\n• Maksimal H-2 sebelum keberangkatan\n• Dikenakan biaya administrasi Rp10.000\n• Hubungi CS untuk proses perubahan",
    "rute": "Rute yang tersedia:\n• Kisaran - Tanjung Balai\n• Kisaran - Batubara\n• Kisaran - Medan\n• Tanjung Balai - Batubara\n• Tanjung Balai - Pematangsiantar\nDan 50+ kota lainnya!",
    "halo": "Halo! Selamat datang di K-Transport Customer Service. Ada yang bisa saya bantu hari ini?",
    "terima kasih": "Sama-sama! Senang bisa membantu Anda. Jika ada pertanyaan lain, tanyakan saja ya 😊",
    "help": "Saya adalah asisten virtual K-Transport. Saya bisa membantu:\n• Cara pemesanan tiket\n• Info pembayaran\n• Kebijakan refund\n• Jadwal & rute\n• Info diskon\n• Aturan bagasi\n• Perubahan tiket\nKetik pertanyaan Anda!"
};

// Fungsi untuk mendapatkan respons chatbot
function getChatbotResponse(message) {
    const lowerMsg = message.toLowerCase().trim();
    
    // Cek kata kunci
    if (lowerMsg.includes("halo") || lowerMsg.includes("hai") || lowerMsg.includes("hello") || lowerMsg === "halo") {
        return faqData["halo"];
    }
    else if (lowerMsg.includes("pesan") || (lowerMsg.includes("tiket") && lowerMsg.includes("cara"))) {
        return faqData["cara pesan tiket"];
    }
    else if (lowerMsg.includes("bayar") || lowerMsg.includes("pembayaran") || lowerMsg.includes("transfer")) {
        return faqData["pembayaran"];
    }
    else if (lowerMsg.includes("refund") || lowerMsg.includes("batal") || lowerMsg.includes("kembali")) {
        return faqData["refund"];
    }
    else if (lowerMsg.includes("jadwal") || lowerMsg.includes("keberangkatan")) {
        return faqData["jadwal"];
    }
    else if (lowerMsg.includes("diskon") || lowerMsg.includes("promo") || lowerMsg.includes("murah")) {
        return faqData["diskon"];
    }
    else if (lowerMsg.includes("bagasi") || lowerMsg.includes("koper") || lowerMsg.includes("barang")) {
        return faqData["bagasi"];
    }
    else if (lowerMsg.includes("jam") || lowerMsg.includes("operasional") || lowerMsg.includes("cs")) {
        return faqData["jam operasional"];
    }
    else if (lowerMsg.includes("ubah") || lowerMsg.includes("reschedule") || lowerMsg.includes("ganti")) {
        return faqData["ubah tiket"];
    }
    else if (lowerMsg.includes("rute") || lowerMsg.includes("tujuan") || lowerMsg.includes("kota")) {
        return faqData["rute"];
    }
    else if (lowerMsg.includes("terima kasih") || lowerMsg.includes("makasih") || lowerMsg.includes("thanks")) {
        return faqData["terima kasih"];
    }
    else if (lowerMsg.includes("tolong") || lowerMsg.includes("bantuan") || lowerMsg.includes("help") || lowerMsg === "?") {
        return faqData["help"];
    }
    else if (lowerMsg.includes("cs") || lowerMsg.includes("customer service") || lowerMsg.includes("kontak")) {
        return "Anda dapat menghubungi CS kami melalui:\n• WhatsApp: 081397530776\n• Email: support@k-transport.co.id\n• Telepon: +62 21 1234 5678\nCS online: 08:00 - 22:00 WIB";
    }
    else if (lowerMsg.includes("harga") || lowerMsg.includes("biaya") || lowerMsg.includes("tarif")) {
        return "Harga tiket bervariasi tergantung rute dan moda transportasi:\n• Kisaran - Tanjung Balai: Rp50.000\n• Kisaran - Batubara: Rp25.000\n• Kisaran - Medan: Rp80.000\nCek harga lengkap di menu 'Pesan Tiket'!";
    }
    else {
        return "Maaf, saya belum mengerti pertanyaan Anda. Silakan ketik 'help' untuk melihat daftar pertanyaan yang bisa saya bantu, atau hubungi CS kami di 081397530776.";
    }
}

// State chatbot
let chatHistory = [];
let isChatOpen = false;

// Render chatbot ke DOM
function renderChatbot() {
    const chatbotRoot = document.getElementById('chatbotRoot');
    if (!chatbotRoot) return;
    
    chatbotRoot.innerHTML = `
        <div class="chatbot-button" id="chatbotToggle">
            <i class="fas fa-headset"></i>
        </div>
    `;
    
    const toggleBtn = document.getElementById('chatbotToggle');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            if (isChatOpen) {
                closeChatbot();
            } else {
                openChatbot();
            }
        });
    }
}

function openChatbot() {
    if (isChatOpen) return;
    isChatOpen = true;
    
    const chatbotRoot = document.getElementById('chatbotRoot');
    if (!chatbotRoot) return;
    
    // Inisialisasi chat history jika kosong
    if (chatHistory.length === 0) {
        chatHistory.push({ type: 'bot', message: faqData["halo"] + "\n\n💡 Ketik 'help' untuk melihat daftar pertanyaan yang bisa saya bantu!" });
    }
    
    chatbotRoot.innerHTML = `
        <div class="chatbot-container" id="chatbotContainer">
            <div class="chatbot-header">
                <h3><i class="fas fa-robot"></i> K-Transport Assistant</h3>
                <button class="close-chat" id="closeChatBtn"><i class="fas fa-times"></i></button>
            </div>
            <div class="chatbot-messages" id="chatMessages">
                ${renderChatMessages()}
            </div>
            <div class="chatbot-suggestions" id="chatSuggestions">
                <button class="suggestion-btn" data-msg="Cara pesan tiket">🎫 Cara Pesan</button>
                <button class="suggestion-btn" data-msg="Info pembayaran">💳 Pembayaran</button>
                <button class="suggestion-btn" data-msg="Jadwal keberangkatan">📅 Jadwal</button>
                <button class="suggestion-btn" data-msg="Info diskon">🏷️ Diskon</button>
                <button class="suggestion-btn" data-msg="Kebijakan refund">↩️ Refund</button>
            </div>
            <div class="chatbot-input">
                <input type="text" id="chatInput" placeholder="Tulis pesan Anda..." autocomplete="off">
                <button id="sendChatBtn"><i class="fas fa-paper-plane"></i></button>
            </div>
        </div>
    `;
    
    // Scroll ke bawah
    scrollChatToBottom();
    
    // Event listeners
    document.getElementById('closeChatBtn').addEventListener('click', closeChatbot);
    document.getElementById('sendChatBtn').addEventListener('click', sendMessage);
    document.getElementById('chatInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
    
    // Suggestion buttons
    document.querySelectorAll('.suggestion-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const msg = btn.getAttribute('data-msg');
            if (msg) {
                document.getElementById('chatInput').value = msg;
                sendMessage();
            }
        });
    });
}

function renderChatMessages() {
    return chatHistory.map(msg => `
        <div class="message ${msg.type}">
            ${msg.type === 'bot' ? '<div class="message-avatar bot-avatar"><i class="fas fa-robot"></i></div>' : '<div class="message-avatar user-avatar"><i class="fas fa-user"></i></div>'}
            <div class="message-content">${formatMessage(msg.message)}</div>
        </div>
    `).join('');
}

function formatMessage(text) {
    // Konversi newline ke <br>
    return text.replace(/\n/g, '<br>').replace(/\*/g, '•');
}

function scrollChatToBottom() {
    const messagesDiv = document.getElementById('chatMessages');
    if (messagesDiv) {
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    if (!message) return;
    
    // Tambah pesan user
    chatHistory.push({ type: 'user', message: message });
    updateChatDisplay();
    input.value = '';
    
    // Tampilkan typing indicator
    showTypingIndicator();
    
    // Simulasi delay respons (seperti AI sedang mengetik)
    setTimeout(() => {
        // Hapus typing indicator
        removeTypingIndicator();
        
        // Dapatkan respons bot
        const response = getChatbotResponse(message);
        chatHistory.push({ type: 'bot', message: response });
        updateChatDisplay();
        scrollChatToBottom();
    }, 500 + Math.random() * 500);
}

function showTypingIndicator() {
    const messagesDiv = document.getElementById('chatMessages');
    if (!messagesDiv) return;
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <div class="message-avatar bot-avatar"><i class="fas fa-robot"></i></div>
        <div class="message-content">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    messagesDiv.appendChild(typingDiv);
    scrollChatToBottom();
}

function removeTypingIndicator() {
    const typingDiv = document.getElementById('typingIndicator');
    if (typingDiv) {
        typingDiv.remove();
    }
}

function updateChatDisplay() {
    const messagesDiv = document.getElementById('chatMessages');
    if (messagesDiv) {
        messagesDiv.innerHTML = renderChatMessages();
        scrollChatToBottom();
    }
}

function closeChatbot() {
    if (!isChatOpen) return;
    isChatOpen = false;
    
    const chatbotRoot = document.getElementById('chatbotRoot');
    if (chatbotRoot) {
        chatbotRoot.innerHTML = `
            <div class="chatbot-button" id="chatbotToggle">
                <i class="fas fa-headset"></i>
            </div>
        `;
        const toggleBtn = document.getElementById('chatbotToggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                if (isChatOpen) {
                    closeChatbot();
                } else {
                    openChatbot();
                }
            });
        }
    }
}

// Inisialisasi chatbot saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    renderChatbot();
});

initNavigation();
switchToPage('home');