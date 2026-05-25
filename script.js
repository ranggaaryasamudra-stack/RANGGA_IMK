// ======================= DATA KONTEN UNTUK SETIAP HALAMAN =======================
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
                    <tr><td>Kisaran - Tanjung Balai</td><td>Bus Eksekutif</td><td>06:30, 12:00, 17:30</td><td>2 jam</td><td>Rp50k</td></tr>
                    <tr><td>Kisaran - Batubara (Limapuluh)</td><td>Mini Bus</td><td>07:00, 10:15, 14:45, 18:30</td><td>1 jam 10 menit</td><td>Rp25k</td></tr>
                    <tr><td>Tanjung Balai - Batubara</td><td>Bus Ekonomi AC</td><td>05:45, 09:20, 13:10, 16:50</td><td>1 jam 30 menit</td><td>Rp35k</td></tr>
                    <tr><td>Kisaran - Medan</td><td>Bus Patas AC</td><td>05:00, 08:30, 12:00, 15:30, 19:00</td><td>3 jam 45 menit</td><td>Rp80k</td></tr>
                    <tr><td>Tanjung Balai - Pematangsiantar</td><td>Kereta api (K-Express)</td><td>07:15, 13:45</td><td>2 jam 20 menit</td><td>Rp65k</td></tr>
                    <tr><td>Batubara - Tebing Tinggi</td><td>Travel Elf</td><td>08:00, 11:00, 15:00</td><td>1 jam 45 menit</td><td>Rp40k</td></tr>
                    <tr><td>Kisaran - Rantau Prapat</td><td>Bus Premium</td><td>07:30, 14:00</td><td>3 jam</td><td>Rp70k</td></tr>
                    <tr><td>Medan - Kisaran (via Tol)</td><td>Bus Eksekutif</td><td>06:00, 09:30, 13:00, 16:30, 20:00</td><td>3 jam 30 menit</td><td>Rp90k</td></tr>
                </tbody>
            </table>
            <div style="margin-top: 1.8rem; background: #EFF5FC; border-radius: 1rem; padding: 1rem;">
                <i class="fas fa-mobile-alt"></i> <strong>K-Transport App:</strong> Booking tiket, cek jadwal realtime, dan e-ticket langsung dari ponsel. Tersedia juga rute antar kota di Sumatera Utara lainnya.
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
                    <div class="info-item"><i class="fas fa-building"></i> <span>Jl. Transportasi No. 12, Jakarta Pusat</span></div>
                    <div class="info-item"><i class="fas fa-phone-alt"></i> <span>+62 21 1234 5678</span></div>
                    <div class="info-item"><i class="fas fa-envelope"></i> <span>support@k-transport.co.id</span></div>
                    <div class="info-item"><i class="fab fa-whatsapp"></i> <span>+62 812 3456 7890 (Chat Only)</span></div>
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
    contact: renderContactPage
};

const contentContainer = document.getElementById('dynamicContent');
let currentPage = 'home';

function switchToPage(pageId) {
    if (!pageRenderers[pageId]) return;
    currentPage = pageId;
    contentContainer.innerHTML = pageRenderers[pageId]();
    attachPageSpecificEvents(pageId);
    updateActiveMenu(pageId);
    document.title = `K-Transport | ${pageId === 'home' ? 'Beranda' : pageId === 'services' ? 'Layanan' : pageId === 'schedule' ? 'Jadwal' : 'Kontak'}`;
}

function attachPageSpecificEvents(pageId) {
    if (pageId === 'home') {
        const exploreBtn = document.getElementById('exploreBtn');
        if (exploreBtn) {
            exploreBtn.addEventListener('click', () => switchToPage('services'));
        }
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

initNavigation();
switchToPage('home');