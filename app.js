const PROFILE_KEY = "lentera.demo.profile";
const CREDENTIAL_KEY = "lentera.demo.credential";
const APPLICATION_KEY = "lentera.demo.application";
const NOTICE_KEY = "lentera.demo.notices";

const app = document.querySelector("#app");
const toast = document.querySelector("#toast");
const selectedUploads = new Map();
let activeWizardStep = 1;
let toastTimer;

const readSession = (key, fallback = null) => {
  try {
    const stored = sessionStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
};

const writeSession = (key, value) => sessionStorage.setItem(key, JSON.stringify(value));
const currentProfile = () => readSession(PROFILE_KEY);
const isSignedIn = () => Boolean(currentProfile());
const routeName = () => location.hash.replace(/^#\/?/, "") || "home";

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3600);
}

function initials(name = "") {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase() || "L";
}

function brand() {
  return `<a class="brand" href="#home" aria-label="Lentera Ibadah, beranda">
    <span class="brand-mark" aria-hidden="true">L</span>
    <span class="brand-copy"><strong>LENTERA IBADAH</strong><span>Layanan Elektronik Terpadu Rekomendasi Rumah Ibadah</span></span>
  </a>`;
}

function header() {
  const loggedIn = isSignedIn();
  const current = routeName();
  const links = loggedIn
    ? [
        ["dashboard", "Beranda"],
        ["pengajuan", "Pengajuan"],
        ["status", "Status"],
        ["notifikasi", "Notifikasi"],
        ["profil", "Profil"],
      ]
    : [
        ["home", "Beranda"],
        ["#tentang", "Tentang"],
        ["#tata-cara", "Tata Cara"],
        ["#bantuan", "Bantuan"],
      ];

  const nav = links.map(([route, label]) => {
    const href = route.startsWith("#") ? route : `#${route}`;
    const isCurrent = current === route;
    return `<a href="${href}" ${isCurrent ? 'aria-current="page"' : ""}>${label}</a>`;
  }).join("");

  const authAction = loggedIn
    ? `<button class="nav-link-button nav-quiet" type="button" data-action="logout">Keluar</button>`
    : `<a href="#login">Masuk</a>`;

  return `<header class="site-header">
    <div class="nav-shell">
      ${brand()}
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" data-action="toggle-nav">Menu</button>
      <nav class="nav-links" id="primary-nav" aria-label="Navigasi utama">${nav}${authAction}</nav>
    </div>
  </header>`;
}

function footer() {
  return `<footer class="site-footer">
    <div class="footer-inner">
      <div>
        <strong>Lentera Ibadah</strong>
        <p>Informasi layanan rekomendasi rumah ibadah FKUB Kota Administrasi Jakarta Timur.</p>
        <p>Prototipe antarmuka. Data tidak dikirim atau disimpan ke server.</p>
      </div>
      <nav class="footer-links" aria-label="Tautan kaki halaman">
        <a href="#home">Beranda</a>
        <a href="#tata-cara">Tata cara</a>
        <a href="#login">Masuk</a>
      </nav>
    </div>
  </footer>`;
}

function wrap(content, { publicPage = false, withFooter = false } = {}) {
  return `${header()}<main id="main" class="main-shell ${publicPage ? "public-main" : ""}">${content}</main>${withFooter ? footer() : ""}`;
}

function homepage() {
  return wrap(`<section class="hero" aria-labelledby="home-title">
      <div class="hero-copy">
        <h1 id="home-title">Ajukan rekomendasi rumah ibadah dengan lebih jelas.</h1>
        <p>Lentera Ibadah membantu panitia menyiapkan dokumen, mengajukan permohonan, dan memantau proses rekomendasi FKUB Jakarta Timur.</p>
        <div class="hero-actions">
          <a class="button" href="#register">Mulai pengajuan</a>
          <a class="button button-secondary" href="#tata-cara">Lihat tata cara</a>
        </div>
      </div>
      <section class="service-preview" aria-label="Contoh alur pengajuan">
        <div class="place-scene" aria-hidden="true"><span class="scene-sun"></span><span class="scene-building scene-mosque"><i></i></span><span class="scene-building scene-church"><i></i></span><span class="scene-building scene-temple"><i></i></span><span class="scene-ground"></span></div>
        <div class="preview-meta"><strong>Alur permohonan</strong><span>FKUB Jakarta Timur</span></div>
        <h2>Setiap tahap, tercatat.</h2>
        <ol class="preview-steps">
          <li><span class="step-mark is-done" aria-hidden="true">✓</span><div><strong>Siapkan berkas</strong><span>Ikuti daftar persyaratan resmi.</span></div></li>
          <li><span class="step-mark" aria-hidden="true">2</span><div><strong>Kirim permohonan</strong><span>Lengkapi data dan dokumen pendukung.</span></div></li>
          <li><span class="step-mark" aria-hidden="true">3</span><div><strong>Pantau pemeriksaan</strong><span>Baca status dan catatan perbaikan.</span></div></li>
        </ol>
      </section>
    </section>
    <section class="section" id="tentang">
      <div class="section-heading">
        <h2>Layanan rekomendasi dalam satu tempat.</h2>
        <p>Informasi pengajuan rumah ibadah dan proses verifikasi disusun agar dapat diikuti oleh panitia dan petugas.</p>
      </div>
      <div class="service-columns">
        <article class="service-item"><h3>Siapkan berkas</h3><p>Gunakan panduan dan daftar dokumen untuk memeriksa kelengkapan sebelum mengajukan.</p></article>
        <article class="service-item"><h3>Pantau proses</h3><p>Lihat tahapan permohonan, jadwal, dan catatan perbaikan dari akun pemohon.</p></article>
        <article class="service-item"><h3>Jaga data warga</h3><p>Data identitas hanya ditampilkan pada area akun dalam prototipe ini.</p></article>
      </div>
    </section>
    <section class="section guide" id="tata-cara">
      <div class="container guide-inner">
        <header><h2>Langkah pengajuan.</h2><p>Siapkan data panitia dan dokumen sebelum memulai.</p></header>
        <ol class="guide-list">
          <li><span class="guide-number">1</span><div><strong>Buat akun pemohon</strong><p>Isi identitas penanggung jawab panitia.</p></div></li>
          <li><span class="guide-number">2</span><div><strong>Lengkapi profil rumah ibadat</strong><p>Masukkan alamat, majelis agama, dan data panitia.</p></div></li>
          <li><span class="guide-number">3</span><div><strong>Unggah dokumen</strong><p>Tambahkan berkas administrasi dan identitas warga.</p></div></li>
          <li><span class="guide-number">4</span><div><strong>Pantau status</strong><p>Periksa pembaruan dan tindak lanjuti catatan verifikator.</p></div></li>
        </ol>
      </div>
    </section>
    <section class="section" id="bantuan">
      <div class="section-heading">
        <h2>Dokumen yang perlu disiapkan.</h2>
        <p>Daftar berikut merangkum dokumen utama. Petugas dapat meminta kelengkapan tambahan sesuai ketentuan.</p>
      </div>
      <div class="requirements">
        <ul class="requirement-list">
          <li>Surat keterangan dan pengesahan dari kelurahan.</li>
          <li>Bukti kepemilikan atau penggunaan lahan.</li>
          <li>IRK, RTLB, gambar bangunan, dan RAB.</li>
          <li>Daftar panitia, calon pengguna, dan warga pendukung.</li>
        </ul>
        <aside class="info-note">Ketentuan dapat berubah. Konfirmasikan persyaratan terbaru kepada sekretariat FKUB sebelum mengirim dokumen asli.</aside>
      </div>
    </section>`, { publicPage: true, withFooter: true });
}

function passwordField({ id, label, name, autocomplete, required = true, hint = "" }) {
  return `<div class="field">
    <label for="${id}">${label}${required ? " *" : ""}</label>
    <div class="password-wrap">
      <input id="${id}" name="${name}" type="password" autocomplete="${autocomplete}" ${required ? "required" : ""} ${hint ? `minlength="8" aria-describedby="${id}-help"` : ""} />
      <button class="password-toggle" type="button" data-action="toggle-password" data-target="${id}" aria-label="Tampilkan kata sandi">Lihat</button>
    </div>
    ${hint ? `<small class="field-help" id="${id}-help">${hint}</small>` : ""}
  </div>`;
}

function authPage(mode) {
  const register = mode === "register";
  const content = register
    ? `<form class="auth-card register-card" id="register-form" novalidate>
          ${brand()}
          <h1>Buat akun pemohon.</h1>
          <p>Isi data sesuai kartu identitas penanggung jawab.</p>
          <div class="notice">Tanda bintang menandakan kolom wajib diisi. Prototipe ini menyimpan data sementara di tab browser ini.</div>
          <h2>Informasi pribadi</h2>
          <div class="form-grid">
            <div class="field field-full"><label for="fullName">Nama lengkap *</label><input id="fullName" name="name" autocomplete="name" required minlength="3" /></div>
            <div class="field"><label for="nik">NIK *</label><input id="nik" name="nik" inputmode="numeric" autocomplete="off" required pattern="[0-9]{16}" maxlength="16" aria-describedby="nik-help" /><small class="field-help" id="nik-help">Masukkan 16 digit sesuai KTP.</small></div>
            <div class="field"><label for="phone">Nomor HP *</label><input id="phone" name="phone" type="tel" autocomplete="tel" required minlength="8" /></div>
            <div class="field"><label for="birthPlace">Tempat lahir *</label><input id="birthPlace" name="birthPlace" autocomplete="off" required /></div>
            <div class="field"><label for="birthDate">Tanggal lahir *</label><input id="birthDate" name="birthDate" type="date" autocomplete="bday" required /></div>
            <div class="field"><label for="religion">Agama *</label><select id="religion" name="religion" required><option value="">Pilih agama</option><option>Islam</option><option>Kristen</option><option>Katolik</option><option>Hindu</option><option>Buddha</option><option>Konghucu</option></select></div>
            <div class="field field-full"><label for="address">Alamat sesuai KTP *</label><textarea id="address" name="address" autocomplete="street-address" required></textarea><small class="field-help">Cantumkan RT/RW, kelurahan, dan kecamatan.</small></div>
          </div>
          <h2>Informasi akun</h2>
          <div class="form-grid">
            <div class="field field-full"><label for="registerEmail">Email *</label><input id="registerEmail" name="email" type="email" autocomplete="email" required /></div>
            ${passwordField({ id: "registerPassword", label: "Kata sandi", name: "password", autocomplete: "new-password", hint: "Minimal 8 karakter." })}
            ${passwordField({ id: "confirmPassword", label: "Konfirmasi kata sandi", name: "confirmPassword", autocomplete: "new-password" })}
          </div>
          <p class="inline-error" id="register-error" aria-live="polite"></p>
          <div class="form-actions"><button class="button" type="submit">Daftar</button></div>
          <p class="form-foot">Sudah punya akun? <a href="#login">Masuk</a></p>
        </form>
      `
    : `<form class="auth-card login-card" id="login-form" novalidate>
          ${brand()}
          <h1>Selamat datang.</h1>
          <p>Masuk ke Lentera Ibadah untuk melanjutkan pengajuan.</p>
          <div class="notice">Mode demo hanya berjalan pada tab browser ini. Jangan gunakan kata sandi penting.</div>
          <div class="form-grid">
            <div class="field field-full"><label for="loginEmail">Email *</label><input id="loginEmail" name="email" type="email" autocomplete="username" required /></div>
            ${passwordField({ id: "loginPassword", label: "Kata sandi", name: "password", autocomplete: "current-password" })}
          </div>
          <p class="inline-error" id="login-error" aria-live="polite"></p>
          <div class="form-actions"><button class="button button-secondary" type="button" data-action="forgot-password">Lupa kata sandi?</button><button class="button" type="submit">Masuk</button></div>
          <p class="form-foot">Belum punya akun? <a href="#register">Daftar sekarang</a></p>
        </form>
      `;
  return `<main id="main" class="auth-main">${content}</main>`;
}

function applicationState() {
  return readSession(APPLICATION_KEY, null);
}

function statusItems(application) {
  const currentIndex = application ? 0 : -1;
  const labels = ["Permohonan diterima", "Pemeriksaan kelengkapan", "Perbaikan dokumen", "Presentasi dan verifikasi", "Rapat pleno", "Rekomendasi"];
  return labels.map((label, index) => {
    const state = application && index < currentIndex ? "Selesai" : index === currentIndex ? "Berlangsung" : "Menunggu";
    return `<li><span>${label}</span><span class="status-tag ${index === currentIndex ? "is-current" : ""}">${state}</span></li>`;
  }).join("");
}

function dashboardPage() {
  const profile = currentProfile();
  const application = applicationState();
  const complete = profile ? 4 : 0;
  return wrap(`<section class="dashboard-hero" aria-labelledby="dashboard-title"><div><p class="breadcrumb">Ruang pemohon · Jakarta Timur</p><h1 id="dashboard-title">Selamat datang, ${escapeHTML(profile.name.split(" ")[0])}.</h1><p>Kelola dokumen dan ikuti perkembangan rekomendasi rumah ibadat.</p><a class="button" href="#pengajuan">${application ? "Lanjutkan pengajuan" : "Mulai pengajuan"}</a></div><div class="dashboard-illustration" aria-hidden="true"><span class="scene-sun"></span><span class="scene-building scene-mosque"><i></i></span><span class="scene-building scene-church"><i></i></span><span class="scene-building scene-temple"><i></i></span><span class="scene-ground"></span></div></section>
    <section class="dashboard-heading">
      <div><p class="breadcrumb">Ringkasan akun</p><h2>Perjalanan pengajuan</h2><p>Pantau tahap dan kelengkapan dari satu tempat.</p></div>
      <span class="account-chip">Akun pemohon aktif</span>
    </section>
    <section class="summary-grid" aria-label="Ringkasan pengajuan">
      <article class="summary-item"><h2>Tahap saat ini</h2><span class="summary-value">${application ? "1/6" : "0/6"}</span><div class="progress-line" role="progressbar" aria-label="Tahap pengajuan" aria-valuemin="0" aria-valuemax="6" aria-valuenow="${application ? 1 : 0}" style="--progress:${application ? "17" : "0"}%"><span></span></div></article>
      <article class="summary-item"><h2>Kelengkapan profil</h2><span class="summary-value">${complete}/4</span><p>${application ? "Data dasar tersimpan di perangkat ini." : "Lengkapi data pengajuan untuk memulai."}</p></article>
      <article class="summary-item"><h2>Perlu tindakan</h2><p>${application ? "Pengajuan demo tersimpan. Periksa kembali data sebelum digunakan di sistem resmi." : "Belum ada permohonan. Mulai pengajuan untuk mengisi data rumah ibadat."}</p></article>
    </section>
    <div class="dashboard-grid">
      <section class="panel"><h2>Tahap pengajuan</h2><ol class="timeline">${statusItems(application)}</ol>
        <div class="panel-actions"><a class="button" href="#pengajuan">${application ? "Lihat pengajuan" : "Mulai pengajuan"}</a><a class="button button-secondary" href="#status">Lihat status</a></div>
      </section>
      <div>
        <section class="panel"><h2>Perlu diperhatikan</h2><ul class="notice-list">
          <li><strong>Data tersimpan di tab ini.</strong><p>Ini prototipe front-end; belum mengirimkan data ke FKUB.</p></li>
          <li><strong>Jaga kerahasiaan identitas.</strong><p>Gunakan data contoh saat mencoba alur unggah.</p></li>
        </ul></section>
        <section class="panel panel-spaced"><h2>Catatan pemeriksaan</h2>${application ? `<p>Pengajuan demo masih menunggu pemeriksaan. Catatan petugas akan muncul di area ini.</p>` : `<p>Belum ada catatan. Catatan revisi akan ditampilkan setelah ada pemeriksaan petugas.</p>`}</section>
      </div>
    </div>`);
}

function profilePage() {
  const profile = currentProfile();
  if (!profile) return authPage("login");
  return wrap(`<section class="page-intro"><p class="breadcrumb">Beranda / Profil akun pemohon</p><h1>Profil pengguna dan kepanitiaan.</h1><p>Kelola data pemohon rekomendasi rumah ibadat dan kontak verifikasi lapangan.</p></section>
    <div class="profile-layout">
      <aside class="profile-card">
        <div class="profile-summary"><span class="profile-avatar" aria-hidden="true">${escapeHTML(initials(profile.name))}</span><h2>${escapeHTML(profile.name)}</h2><p>Penanggung jawab panitia</p><p>${escapeHTML(profile.religion || "Agama belum diisi")}</p><span class="status-tag">Akun pemohon aktif</span>
          <hr class="section-rule"><p><strong>Status rekomendasi</strong><br>${applicationState() ? "Permohonan demo tersimpan" : "Belum ada permohonan aktif"}</p></div>
        <div class="profile-help"><strong>Pusat bantuan verifikasi FKUB</strong><br>Hubungi sekretariat melalui kanal resmi untuk informasi persyaratan.</div>
      </aside>
      <form class="profile-form" id="profile-form">
        <div class="notice">Perubahan hanya tersimpan sementara pada tab browser ini. Jangan masukkan data warga sebenarnya ke prototipe.</div>
        <h2>Identitas pribadi</h2>
        <div class="form-grid">
          <div class="field"><label for="profileName">Nama lengkap *</label><input id="profileName" name="name" value="${escapeAttribute(profile.name)}" required /></div>
          <div class="field"><label for="profileBirthPlace">Tempat lahir</label><input id="profileBirthPlace" name="birthPlace" value="${escapeAttribute(profile.birthPlace || "")}" /></div>
          <div class="field"><label for="profileNik">NIK *</label><input id="profileNik" name="nik" inputmode="numeric" pattern="[0-9]{16}" maxlength="16" value="${escapeAttribute(profile.nik || "")}" required /></div>
          <div class="field"><label for="profileBirthDate">Tanggal lahir</label><input id="profileBirthDate" name="birthDate" type="date" value="${escapeAttribute(profile.birthDate || "")}" /></div>
          <div class="field"><label for="profilePhone">Nomor WhatsApp / HP *</label><input id="profilePhone" name="phone" type="tel" value="${escapeAttribute(profile.phone || "")}" required /></div>
          <div class="field"><label for="profileAddress">Alamat</label><input id="profileAddress" name="address" value="${escapeAttribute(profile.address || "")}" /></div>
          <div class="field"><label for="profileReligion">Agama / denominasi</label><select id="profileReligion" name="religion">${religionOptions(profile.religion)}</select></div>
        </div>
        <h2>Akun</h2>
        <div class="form-grid">
          <div class="field"><label for="profileEmail">Email</label><input id="profileEmail" type="email" value="${escapeAttribute(profile.email)}" disabled /></div>
          <div class="field"><span class="field-label">Kata sandi</span><p class="password-state">Tersimpan untuk sesi demo ini.</p><button class="text-link" type="button" data-action="change-password">Ganti kata sandi</button></div>
        </div>
        <p class="inline-error" id="profile-error" aria-live="polite"></p>
        <div class="form-actions"><button class="button button-secondary" type="reset">Batal / reset</button><button class="button" type="submit">Simpan perubahan</button></div>
      </form>
    </div>`);
}

function religionOptions(selected = "") {
  return `<option value="">Pilih agama</option>${["Islam", "Kristen", "Katolik", "Hindu", "Buddha", "Konghucu"].map((item) => `<option ${selected === item ? "selected" : ""}>${item}</option>`).join("")}`;
}

function statusPage() {
  const application = applicationState();
  return wrap(`<section class="page-intro"><p class="breadcrumb">Beranda / Status</p><h1>Status permohonan.</h1><p>Riwayat tahapan dan catatan untuk pengajuan pada akun ini.</p></section>
    ${application ? `<section class="panel"><div class="preview-meta"><strong>${escapeHTML(application.houseName)}</strong><span>Data demo lokal</span></div><h2 class="panel-subheading">Tahapan verifikasi</h2><ol class="timeline">${statusItems(application)}</ol><h2 class="panel-subheading panel-subheading-later">Catatan revisi</h2><p>Belum ada catatan dari verifikator.</p></section>` : `<section class="empty-state"><h2>Belum ada permohonan.</h2><p>Mulai pengajuan untuk melihat tahap dan riwayat pemeriksaan di sini.</p><a class="button" href="#pengajuan">Mulai pengajuan</a></section>`}`);
}

function notificationPage() {
  const notices = readSession(NOTICE_KEY, []);
  const noticeRows = notices.length
    ? notices.map((notice, index) => `<li class="notification-row"><div><h2>${escapeHTML(notice.title)}</h2><p>${escapeHTML(notice.body)}</p></div><time>${escapeHTML(notice.date)}</time></li>`).join("")
    : `<li class="empty-state"><h2>Belum ada notifikasi.</h2><p>Pembaruan status akan terlihat di halaman ini.</p></li>`;
  return wrap(`<section class="page-intro"><p class="breadcrumb">Beranda / Notifikasi</p><h1>Notifikasi.</h1><p>Pembaruan dan pengingat terkait permohonan.</p></section>
    <section class="panel"><ul class="notice-list">${noticeRows}</ul><div class="panel-actions"><button class="button button-secondary" type="button" data-action="clear-notices" ${notices.length ? "" : "disabled"}>Tandai sudah dibaca</button></div></section>`);
}

function wizardPage() {
  const profile = currentProfile();
  if (!profile) return authPage("login");
  const details = readSession("lentera.demo.application-draft", {});
  const step = activeWizardStep;
  const stepList = `<ol class="wizard-steps" aria-label="Langkah pengajuan">
    <li ${step === 1 ? 'aria-current="step"' : ""}>1. Data rumah ibadat</li><li ${step === 2 ? 'aria-current="step"' : ""}>2. Dokumen administrasi</li><li ${step === 3 ? 'aria-current="step"' : ""}>3. Data kependudukan</li>
  </ol>`;
  let stepContent = "";
  if (step === 1) {
    stepContent = `<div class="form-grid">
      <div class="field field-full"><label for="houseName">Nama rumah ibadat *</label><input id="houseName" name="houseName" value="${escapeAttribute(details.houseName || "")}" required /></div>
      <div class="field"><label for="denomination">Majelis agama *</label><select id="denomination" name="denomination" required>${religionOptions(details.denomination || "")}</select></div>
      <div class="field"><label for="landStatus">Status lahan *</label><select id="landStatus" name="landStatus" required><option value="">Pilih status</option><option ${details.landStatus === "Milik sendiri" ? "selected" : ""}>Milik sendiri</option><option ${details.landStatus === "Sewa" ? "selected" : ""}>Sewa</option></select></div>
      <div class="field field-full"><label for="houseAddress">Alamat lokasi pembangunan *</label><textarea id="houseAddress" name="houseAddress" required>${escapeHTML(details.houseAddress || "")}</textarea></div>
      <div class="field"><label for="committeeName">Nama ketua panitia *</label><input id="committeeName" name="committeeName" value="${escapeAttribute(details.committeeName || profile.name)}" required /></div>
      <div class="field"><label for="committeePhone">Nomor kontak panitia *</label><input id="committeePhone" name="committeePhone" type="tel" value="${escapeAttribute(details.committeePhone || profile.phone || "")}" required /></div>
    </div>`;
  } else if (step === 2) {
    const docs = [["surat-lurah", "Surat keterangan lurah"], ["bukti-lahan", "Bukti kepemilikan / penggunaan lahan"], ["irk-rtlb", "IRK dan RTLB"], ["gambar", "Gambar rencana bangunan"], ["rab", "Rencana anggaran biaya"], ["sk-panitia", "SK panitia pembangunan"]];
    stepContent = `<p class="muted">Unggah berkas PDF atau gambar. Setiap berkas hanya dipilih di perangkat ini, belum dikirim ke server.</p><div class="document-grid">${docs.map(([key, label]) => `<div class="upload-field"><label for="doc-${key}">${label} *</label><input id="doc-${key}" type="file" accept=".pdf,.jpg,.jpeg,.png" data-upload="${key}" /><small id="file-${key}">${selectedUploads.has(key) ? escapeHTML(selectedUploads.get(key).name) : "Belum ada berkas dipilih."}</small></div>`).join("")}</div>`;
  } else {
    stepContent = `<p class="muted">Pilih banyak foto KTP sekaligus. Unggah hanya data contoh pada prototipe ini.</p>
      <div class="document-grid">
        <div class="upload-field"><label for="users-ktp">KTP calon pengguna</label><input id="users-ktp" type="file" accept=".jpg,.jpeg,.png,.zip" multiple data-upload="users-ktp" /><small id="file-users-ktp">${selectedUploads.has("users-ktp") ? `${selectedUploads.get("users-ktp").length} file dipilih.` : "Pilih tepat 90 foto atau satu arsip ZIP."}</small></div>
        <div class="upload-field"><label for="supporters-ktp">KTP warga pendukung</label><input id="supporters-ktp" type="file" accept=".jpg,.jpeg,.png,.zip" multiple data-upload="supporters-ktp" /><small id="file-supporters-ktp">${selectedUploads.has("supporters-ktp") ? `${selectedUploads.get("supporters-ktp").length} file dipilih.` : "Pilih tepat 60 foto atau satu arsip ZIP."}</small></div>
      </div>
      <label class="check-row"><input id="demo-consent" type="checkbox" required /><span>Saya memahami bahwa ini hanya prototipe. Data tidak dikirim ke FKUB dan tidak boleh berisi identitas warga sebenarnya.</span></label>`;
  }
  return wrap(`<section class="wizard">
    <div class="page-intro"><p class="breadcrumb"><a href="#dashboard">Beranda</a> / Pengajuan</p><h1>Pengajuan rekomendasi.</h1><p>Lengkapi data secara bertahap. Anda dapat kembali untuk memperbaiki jawaban.</p></div>
    ${stepList}<form class="panel" id="wizard-form" novalidate>${stepContent}<p class="inline-error" id="wizard-error" aria-live="polite"></p><div class="form-actions">${step > 1 ? `<button class="button button-secondary" type="button" data-action="wizard-back">Kembali</button>` : `<a class="text-link" href="#dashboard">Simpan dan keluar</a>`}<button class="button" type="submit">${step < 3 ? "Lanjut" : "Kirim pengajuan demo"}</button></div></form>
  </section>`);
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function escapeAttribute(value = "") {
  return escapeHTML(value);
}

function render() {
  const route = routeName();
  if (["dashboard", "pengajuan", "status", "notifikasi", "profil"].includes(route) && !isSignedIn()) {
    location.hash = "login";
    return;
  }
  const page = {
    home: homepage,
    login: () => authPage("login"),
    register: () => authPage("register"),
    dashboard: dashboardPage,
    pengajuan: wizardPage,
    status: statusPage,
    notifikasi: notificationPage,
    profil: profilePage,
  }[route] || homepage;
  app.innerHTML = page();
  document.title = `${pageTitle(route)} | Lentera Ibadah`;
  if (route === "pengajuan") attachUploadHandlers();
  if (route === "register") setMaxBirthDate();
}

function pageTitle(route) {
  return ({
    home: "Beranda", login: "Masuk", register: "Daftar", dashboard: "Beranda pemohon",
    pengajuan: "Pengajuan", status: "Status", notifikasi: "Notifikasi", profil: "Profil",
  })[route] || "Beranda";
}

function setMaxBirthDate() {
  const input = document.querySelector("#birthDate");
  if (input) input.max = new Date().toISOString().slice(0, 10);
}

function getFormValues(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function toBase64(bytes) {
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function passwordHash(password, salt) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" }, key, 256);
  return toBase64(new Uint8Array(bits));
}

async function handleRegister(form) {
  const values = getFormValues(form);
  const error = document.querySelector("#register-error");
  if (!form.reportValidity()) return;
  if (!/^\d{16}$/.test(values.nik)) {
    error.textContent = "NIK harus terdiri dari 16 angka.";
    document.querySelector("#nik").focus();
    return;
  }
  if (values.password !== values.confirmPassword) {
    error.textContent = "Konfirmasi kata sandi belum sama.";
    document.querySelector("#confirmPassword").focus();
    return;
  }
  if (values.birthDate && new Date(values.birthDate) > new Date()) {
    error.textContent = "Tanggal lahir tidak boleh di masa depan.";
    document.querySelector("#birthDate").focus();
    return;
  }
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const credential = { email: values.email.trim().toLowerCase(), salt: toBase64(salt), hash: await passwordHash(values.password, salt) };
  const profile = {
    name: values.name.trim(), nik: values.nik, phone: values.phone.trim(),
    birthPlace: values.birthPlace.trim(), birthDate: values.birthDate,
    religion: values.religion, address: values.address.trim(), email: credential.email,
  };
  writeSession(CREDENTIAL_KEY, credential);
  writeSession(PROFILE_KEY, profile);
  writeSession(NOTICE_KEY, [{ title: "Akun demo dibuat", body: "Akun tersimpan sementara pada tab ini. Belum ada data yang dikirim ke FKUB.", date: "Baru saja" }]);
  location.hash = "dashboard";
  showToast("Akun demo berhasil dibuat di tab ini.");
}

async function handleLogin(form) {
  const values = getFormValues(form);
  const error = document.querySelector("#login-error");
  if (!form.reportValidity()) return;
  const credential = readSession(CREDENTIAL_KEY);
  const email = values.email.trim().toLowerCase();
  if (!credential || credential.email !== email) {
    error.textContent = "Akun demo belum ditemukan di tab ini. Buat akun terlebih dahulu.";
    document.querySelector("#loginEmail").focus();
    return;
  }
  const salt = Uint8Array.from(credential.salt.match(/.{2}/g).map((byte) => Number.parseInt(byte, 16)));
  if (await passwordHash(values.password, salt) !== credential.hash) {
    error.textContent = "Kata sandi tidak sesuai.";
    document.querySelector("#loginPassword").focus();
    return;
  }
  location.hash = "dashboard";
  showToast("Berhasil masuk ke akun demo.");
}

function saveProfile(form) {
  if (!form.reportValidity()) return;
  const values = getFormValues(form);
  const profile = currentProfile();
  if (!/^\d{16}$/.test(values.nik)) {
    document.querySelector("#profile-error").textContent = "NIK harus terdiri dari 16 angka.";
    document.querySelector("#profileNik").focus();
    return;
  }
  writeSession(PROFILE_KEY, { ...profile, ...values, email: profile.email });
  render();
  showToast("Profil diperbarui pada tab ini.");
}

function saveWizardStep(form) {
  const error = document.querySelector("#wizard-error");
  if (activeWizardStep === 1) {
    if (!form.reportValidity()) return;
    writeSession("lentera.demo.application-draft", getFormValues(form));
    activeWizardStep = 2;
    render();
    return;
  }
  if (activeWizardStep === 2) {
    const requiredDocs = ["surat-lurah", "bukti-lahan", "irk-rtlb", "gambar", "rab", "sk-panitia"];
    const missing = requiredDocs.find((key) => !selectedUploads.has(key));
    if (missing) {
      error.textContent = "Pilih semua dokumen wajib sebelum melanjutkan.";
      document.querySelector(`[data-upload="${missing}"]`).focus();
      return;
    }
    activeWizardStep = 3;
    render();
    return;
  }
  const consent = document.querySelector("#demo-consent");
  if (!consent.checked) {
    error.textContent = "Centang konfirmasi prototipe sebelum melanjutkan.";
    consent.focus();
    return;
  }
  const validKtpSelection = (key, expected) => {
    const files = selectedUploads.get(key);
    if (!Array.isArray(files)) return false;
    return (files.length === 1 && files[0].name.toLowerCase().endsWith(".zip")) || files.length === expected;
  };
  if (!validKtpSelection("users-ktp", 90)) {
    error.textContent = "Pilih tepat 90 foto KTP calon pengguna atau satu arsip ZIP.";
    document.querySelector("#users-ktp").focus();
    return;
  }
  if (!validKtpSelection("supporters-ktp", 60)) {
    error.textContent = "Pilih tepat 60 foto KTP warga pendukung atau satu arsip ZIP.";
    document.querySelector("#supporters-ktp").focus();
    return;
  }
  const draft = readSession("lentera.demo.application-draft", {});
  const application = { ...draft, submittedAt: new Date().toISOString() };
  writeSession(APPLICATION_KEY, application);
  const notices = readSession(NOTICE_KEY, []);
  notices.unshift({ title: "Pengajuan demo tersimpan", body: `${application.houseName} tercatat di tab ini. Pengajuan belum dikirim ke FKUB.`, date: "Baru saja" });
  writeSession(NOTICE_KEY, notices);
  selectedUploads.clear();
  activeWizardStep = 1;
  location.hash = "status";
  showToast("Pengajuan demo tersimpan di tab ini, belum dikirim.");
}

function attachUploadHandlers() {
  document.querySelectorAll("[data-upload]").forEach((input) => {
    input.addEventListener("change", () => {
      const key = input.dataset.upload;
      const files = [...(input.files || [])];
      const expectedCount = key === "users-ktp" ? 90 : key === "supporters-ktp" ? 60 : null;
      const allowed = key.endsWith("ktp")
        ? [".jpg", ".jpeg", ".png", ".zip"]
        : [".pdf", ".jpg", ".jpeg", ".png"];
      const invalid = files.find((file) => !allowed.some((extension) => file.name.toLowerCase().endsWith(extension)));
      const error = document.querySelector("#wizard-error");
      if (invalid || (expectedCount && files.length > expectedCount)) {
        input.value = "";
        selectedUploads.delete(key);
        error.textContent = invalid
          ? `${invalid.name} memiliki format yang tidak didukung.`
          : `Pilih maksimal ${expectedCount} foto atau satu arsip ZIP.`;
        const label = document.querySelector(`#file-${CSS.escape(key)}`);
        if (label) label.textContent = `Pilih tepat ${expectedCount} foto atau satu arsip ZIP.`;
        return;
      }
      if (error) error.textContent = "";
      if (!files.length) {
        selectedUploads.delete(key);
      } else {
        selectedUploads.set(key, input.multiple ? files : files[0]);
      }
      const label = document.querySelector(`#file-${CSS.escape(key)}`);
      if (label) {
        const selected = selectedUploads.get(key);
        label.textContent = Array.isArray(selected)
          ? `${selected.length} file dipilih: ${selected.slice(0, 3).map((file) => file.name).join(", ")}${selected.length > 3 ? ", …" : ""}`
          : selected?.name || "Belum ada berkas dipilih.";
      }
    });
  });
}

function togglePassword(button) {
  const input = document.getElementById(button.dataset.target);
  if (!input) return;
  const visible = input.type === "password";
  input.type = visible ? "text" : "password";
  button.textContent = visible ? "Sembunyi" : "Lihat";
  button.setAttribute("aria-label", visible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi");
}

async function changePassword() {
  const credential = readSession(CREDENTIAL_KEY);
  if (!credential) return showToast("Sesi akun tidak ditemukan. Silakan buat akun demo kembali.");
  const oldPassword = prompt("Masukkan kata sandi saat ini:");
  if (oldPassword === null) return;
  const salt = Uint8Array.from(credential.salt.match(/.{2}/g).map((byte) => Number.parseInt(byte, 16)));
  if (await passwordHash(oldPassword, salt) !== credential.hash) return showToast("Kata sandi saat ini tidak sesuai.");
  const newPassword = prompt("Masukkan kata sandi baru, minimal 8 karakter:");
  if (newPassword === null) return;
  if (newPassword.length < 8) return showToast("Kata sandi baru minimal 8 karakter.");
  const newSalt = crypto.getRandomValues(new Uint8Array(16));
  writeSession(CREDENTIAL_KEY, { ...credential, salt: toBase64(newSalt), hash: await passwordHash(newPassword, newSalt) });
  showToast("Kata sandi demo berhasil diperbarui.");
}

app.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id === "register-form") handleRegister(form);
  if (form.id === "login-form") handleLogin(form);
  if (form.id === "profile-form") saveProfile(form);
  if (form.id === "wizard-form") saveWizardStep(form);
});

app.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "toggle-password") togglePassword(button);
  if (action === "logout") {
    sessionStorage.removeItem(PROFILE_KEY);
    sessionStorage.removeItem(CREDENTIAL_KEY);
    sessionStorage.removeItem(APPLICATION_KEY);
    sessionStorage.removeItem("lentera.demo.application-draft");
    sessionStorage.removeItem(NOTICE_KEY);
    selectedUploads.clear();
    location.hash = "home";
    showToast("Anda keluar dari akun demo.");
  }
  if (action === "toggle-nav") {
    const nav = document.querySelector("#primary-nav");
    const open = nav.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(open));
  }
  if (action === "wizard-back") {
    activeWizardStep = Math.max(1, activeWizardStep - 1);
    render();
  }
  if (action === "clear-notices") {
    writeSession(NOTICE_KEY, []);
    render();
    showToast("Notifikasi ditandai sudah dibaca.");
  }
  if (action === "forgot-password") {
    showToast("Reset kata sandi belum terhubung pada prototipe ini.");
  }
  if (action === "change-password") changePassword();
});

window.addEventListener("hashchange", () => {
  if (routeName() !== "pengajuan") activeWizardStep = 1;
  render();
});

render();
